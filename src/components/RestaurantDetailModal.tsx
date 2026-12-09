import React, { useEffect, useState } from 'react';
import {
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Globe,
  Heart,
  Info,
  MapPin,
  Minus,
  Plus,
  Quote,
  Users,
  Utensils,
  X,
} from 'lucide-react';
import {
  RestaurantEntry,
  getRestaurantOpenStatus,
} from '../data/restaurantsData';
import { ListingCity, SearchCriteria, TripItem } from '../types/booking';
import { BubbleRating } from './BubbleRating';

interface RestaurantDetailModalProps {
  restaurant: RestaurantEntry | null;
  search: SearchCriteria;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
  onClose: () => void;
  onAddToTrip: (item: Omit<TripItem, 'cartItemId'>) => void;
}

export const RestaurantDetailModal: React.FC<RestaurantDetailModalProps> = ({
  restaurant,
  search,
  isFavourite,
  onToggleFavourite,
  onClose,
  onAddToTrip,
}) => {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [selectedOptionId, setSelectedOptionId] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>(search.checkIn);
  const [partySize, setPartySize] = useState<number>(Math.max(1, search.guests));

  useEffect(() => {
    if (!restaurant) return;
    setPhotoIdx(0);
    setSelectedOptionId(restaurant.diningOptions[0]?.id || '');
    setSelectedTimeSlot(
      restaurant.timeSlots[1] || restaurant.timeSlots[0] || '19:00'
    );
    setSelectedDate(search.checkIn);
    setPartySize(Math.max(1, search.guests));
  }, [restaurant, search.checkIn, search.guests]);

  useEffect(() => {
    if (!restaurant) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [restaurant, onClose]);

  if (!restaurant) return null;

  const photos = restaurant.images.length > 0 ? restaurant.images : [];
  const currentPhoto = photos[photoIdx] || '';
  const openStatus = getRestaurantOpenStatus(restaurant);
  const selectedOption =
    restaurant.diningOptions.find((o) => o.id === selectedOptionId) ||
    restaurant.diningOptions[0];
  const unitPrice = selectedOption ? selectedOption.unitPrice : 0;
  const estimatedTotal = unitPrice * partySize;

  const handleConfirmAdd = () => {
    const optionName = selectedOption?.name || 'Table Reservation';
    onAddToTrip({
      listingId: restaurant.id,
      category: 'restaurants',
      title: restaurant.name,
      city: restaurant.city as ListingCity,
      imageUrl: restaurant.images[0],
      unitPrice,
      quantity: partySize,
      unitLabel: 'guest',
      configurationSummary: `${optionName} · ${selectedTimeSlot} seating · ${selectedDate}`,
      selectedDate,
      selectedOptionName: optionName,
      timeSlot: selectedTimeSlot,
    });
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="restaurant-detail-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-black/10 w-full max-w-4xl max-h-[92vh] overflow-hidden flex flex-col">
        {/* Top Modal Header */}
        <div className="px-5 sm:px-7 py-4 border-b border-black/[0.08] flex items-center justify-between gap-4 bg-white">
          <div className="min-w-0">
            <div className="flex items-center flex-wrap gap-2 text-xs font-medium text-[#002B11]/65">
              <span className="text-[#00AA6C] font-bold">
                #{restaurant.rank} {restaurant.city} Dining
              </span>
              <span aria-hidden="true">·</span>
              <span>{restaurant.cuisineLabel}</span>
              {restaurant.priceCategory && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#002B11]">
                    {restaurant.priceCategory}
                    {restaurant.priceTier ? ` (${restaurant.priceTier})` : ''}
                  </span>
                </>
              )}
              <span aria-hidden="true">·</span>
              <span>{restaurant.city}</span>
            </div>
            <h2
              id="restaurant-detail-title"
              className="text-lg sm:text-2xl font-display font-extrabold text-[#002B11] truncate mt-0.5"
            >
              {restaurant.name}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleFavourite(restaurant.id)}
              aria-pressed={isFavourite}
              aria-label={
                isFavourite
                  ? `Remove ${restaurant.name} from favourites`
                  : `Save ${restaurant.name} to favourites`
              }
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                isFavourite
                  ? 'bg-[#002B11] border-[#002B11] text-[#34E0A1]'
                  : 'bg-[#F2F2F2] border-transparent text-[#002B11] hover:bg-[#E5E5E5]'
              }`}
            >
              <Heart
                className="w-4 h-4"
                fill={isFavourite ? 'currentColor' : 'none'}
              />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close restaurant details"
              className="w-9 h-9 rounded-full bg-[#F2F2F2] hover:bg-[#E5E5E5] flex items-center justify-center text-[#002B11] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto thin-scrollbar p-5 sm:p-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            {/* Left 7 cols: Gallery, Status & Hours, Description & Highlights */}
            <div className="lg:col-span-7 space-y-5">
              {/* Interactive Photo Gallery */}
              <div className="space-y-2.5">
                <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden bg-[#E9EFEA] border border-black/[0.08]">
                  {currentPhoto && (
                    <img
                      src={currentPhoto}
                      alt={`${restaurant.name} in ${restaurant.city} — photo ${photoIdx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  )}

                  {photos.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setPhotoIdx(
                            (i) => (i - 1 + photos.length) % photos.length
                          )
                        }
                        aria-label={`Previous photo of ${restaurant.name}`}
                        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center cursor-pointer"
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setPhotoIdx((i) => (i + 1) % photos.length)
                        }
                        aria-label={`Next photo of ${restaurant.name}`}
                        className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center cursor-pointer"
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                      <div className="absolute bottom-3 right-3 px-2.5 py-0.5 rounded-full bg-black/65 text-white text-[11px] font-mono tabular-nums">
                        {photoIdx + 1} / {photos.length}
                      </div>
                    </>
                  )}
                </div>

                {photos.length > 1 && (
                  <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                    {photos.map((src, idx) => (
                      <button
                        key={`${restaurant.id}-thumb-${idx}`}
                        type="button"
                        onClick={() => setPhotoIdx(idx)}
                        className={`w-20 h-14 rounded-lg overflow-hidden border-2 shrink-0 cursor-pointer transition-all ${
                          idx === photoIdx
                            ? 'border-[#00AA6C]'
                            : 'border-transparent opacity-65 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={src}
                          alt={`${restaurant.name} thumbnail ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Rating + Live Open Status + Menu Link */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 flex-wrap">
                  {restaurant.rating !== null ? (
                    <>
                      <BubbleRating
                        rating={restaurant.rating}
                        reviewCount={restaurant.reviewCount ?? undefined}
                        size="md"
                      />
                      {restaurant.reviewCount !== null && (
                        <span className="text-xs text-[#002B11]/65 tabular-nums">
                          ({restaurant.reviewCount.toLocaleString()}{' '}
                          {restaurant.reviewCount === 1 ? 'review' : 'reviews'})
                        </span>
                      )}
                    </>
                  ) : (
                    <span className="text-xs font-semibold text-[#002B11]/60">
                      Traveler rating not yet listed
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  {restaurant.menuUrl && (
                    <a
                      href={restaurant.menuUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-black/15 hover:border-[#00AA6C] text-xs font-bold text-[#002B11] hover:text-[#00AA6C] transition-colors"
                    >
                      <ExternalLink className="w-3 h-3" />
                      <span>Official site / menu</span>
                    </a>
                  )}
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold ${
                      openStatus.statusType === 'open'
                        ? 'bg-[#EDF8F3] text-[#00AA6C] border border-[#00AA6C]/25'
                        : openStatus.statusType === 'permanently-closed'
                          ? 'bg-rose-50 text-rose-800 border border-rose-200'
                          : 'bg-[#F2F2F2] text-[#002B11]/75 border border-black/10'
                    }`}
                  >
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>{openStatus.label}</span>
                  </span>
                </div>
              </div>

              {/* Description */}
              <p className="text-[15px] text-[#002B11]/85 leading-relaxed">
                {restaurant.shortDescription}
              </p>

              {/* Highlighted Guest Review */}
              {restaurant.featuredReview && (
                <div className="p-3.5 rounded-xl bg-[#FAFAFA] border border-black/[0.07] flex items-start gap-2.5">
                  <Quote className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-[13px] italic text-[#002B11]/80 leading-relaxed">
                    “{restaurant.featuredReview.excerpt}”
                  </p>
                </div>
              )}

              {/* Address, Hours & Culinary Origin Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-[#F6F8F7] border border-black/[0.06]">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#00AA6C] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#002B11]/55">
                      Address &amp; Location
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[#002B11] mt-0.5">
                      {restaurant.address}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-[#00AA6C] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#002B11]/55">
                      Opening Hours (CAT · Zambia Time)
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[#002B11] mt-0.5">
                      {restaurant.schedule.summary}
                    </div>
                    {restaurant.contactPhone && (
                      <div className="text-xs text-[#00AA6C] font-mono font-bold mt-1">
                        Phone: {restaurant.contactPhone}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Globe className="w-4 h-4 text-[#00AA6C] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#002B11]/55">
                      Restaurant Type / Country of Cuisine
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[#002B11] mt-0.5">
                      {restaurant.cuisineOrigins.join(', ')}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <Utensils className="w-4 h-4 text-[#00AA6C] mt-0.5 shrink-0" />
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#002B11]/55">
                      Meal Service
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-[#002B11] mt-0.5">
                      {restaurant.mealTypes.join(' · ')}
                    </div>
                  </div>
                </div>
              </div>

              {restaurant.reservationRequired && (
                <div className="flex items-start gap-2 p-3 rounded-xl bg-[#EDF8F3] border border-[#00AA6C]/25 text-xs text-[#002B11]/85 leading-relaxed">
                  <Info className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                  <span>
                    Advance reservation is required for {restaurant.name}. Use
                    the planner on the right to add your preferred seating to
                    your Trip Bill.
                  </span>
                </div>
              )}

              {/* Menu & Experience Highlights */}
              <div className="pt-2 border-t border-black/[0.07] space-y-4">
                <div>
                  <h3 className="text-sm font-display font-bold text-[#002B11] mb-2.5">
                    Signature Dishes &amp; Highlights
                  </h3>
                  <ul className="space-y-2">
                    {restaurant.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-[13px] text-[#002B11]/80 leading-relaxed"
                      >
                        <CheckCircle2 className="w-4 h-4 text-[#00AA6C] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {restaurant.dietaryRestrictions.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#002B11]/60 mb-1.5">
                      Verified Dietary Options
                    </h4>
                    <p className="text-xs sm:text-[13px] font-medium text-[#002B11]/85">
                      {restaurant.dietaryRestrictions.join(' · ')}
                    </p>
                  </div>
                )}

                {restaurant.features.length > 0 && (
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#002B11]/60 mb-1.5">
                      Features &amp; Occasions
                    </h4>
                    <p className="text-xs sm:text-[13px] text-[#002B11]/75">
                      {[...restaurant.features, ...restaurant.greatFor].join(' · ')}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Right 5 cols: Table & Trip Bill Reservation Planner */}
            <div className="lg:col-span-5">
              <div className="sticky top-0 p-5 rounded-2xl bg-[#F2F2F2]/75 border border-black/[0.08] space-y-5">
                <div className="border-b border-black/[0.08] pb-4 flex items-baseline justify-between gap-2">
                  <div>
                    <span className="text-xs font-semibold text-[#002B11]/60 block">
                      {restaurant.priceCategory
                        ? `Price Category · ${restaurant.priceCategory}`
                        : 'Price Category'}
                    </span>
                    <div className="text-lg font-display font-extrabold text-[#002B11] mt-0.5 tabular-nums">
                      {unitPrice > 0 ? (
                        <>
                          ${unitPrice}{' '}
                          <span className="text-xs font-medium text-[#002B11]/65">
                            / guest (est.)
                          </span>
                        </>
                      ) : restaurant.priceCategory ? (
                        'Table Hold · $0 deposit'
                      ) : (
                        'Menu priced at venue'
                      )}
                    </div>
                  </div>
                  {restaurant.rating !== null && (
                    <BubbleRating rating={restaurant.rating} showNumeric size="sm" />
                  )}
                </div>

                {/* Dining / Reservation Option */}
                <div>
                  <label className="block text-xs font-bold text-[#002B11] mb-2">
                    Select Dining / Reservation Option
                  </label>
                  <div className="space-y-2">
                    {restaurant.diningOptions.map((opt) => {
                      const active = opt.id === selectedOption?.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setSelectedOptionId(opt.id)}
                          className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                            active
                              ? 'bg-white border-[#00AA6C] ring-1 ring-[#00AA6C]'
                              : 'bg-white/70 border-black/10 hover:border-black/25'
                          }`}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[#002B11]">
                              {opt.name}
                            </span>
                            <span className="text-xs font-mono font-bold text-[#00AA6C] tabular-nums shrink-0">
                              {opt.unitPrice > 0
                                ? `$${opt.unitPrice}/guest`
                                : 'Free hold'}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#002B11]/65 mt-0.5">
                            {opt.description}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Seating Time Slots */}
                <div>
                  <label className="flex items-center gap-1.5 text-xs font-bold text-[#002B11] mb-2">
                    <Utensils className="w-3.5 h-3.5 text-[#00AA6C]" />
                    Preferred Seating Time
                  </label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {restaurant.timeSlots.map((slot) => {
                      const active = slot === selectedTimeSlot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`py-2 rounded-lg text-xs font-mono font-semibold border transition-colors cursor-pointer tabular-nums ${
                            active
                              ? 'bg-[#002B11] border-[#002B11] text-[#34E0A1]'
                              : 'bg-white border-black/10 text-[#002B11] hover:border-[#00AA6C]'
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Preferred Date */}
                <div>
                  <label
                    htmlFor="restaurant-detail-date"
                    className="flex items-center gap-1.5 text-xs font-bold text-[#002B11] mb-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#00AA6C]" />
                    Preferred Dining Date
                  </label>
                  <input
                    id="restaurant-detail-date"
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-black/10 text-sm font-semibold text-[#002B11] focus:outline-none focus:ring-2 focus:ring-[#00AA6C] tabular-nums"
                  />
                </div>

                {/* Party Size Stepper */}
                <div className="flex items-center justify-between bg-white px-3.5 py-2.5 rounded-xl border border-black/10">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-[#00AA6C]" />
                    <span className="text-xs font-bold text-[#002B11]">
                      Party Size (Guests)
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      aria-label="Decrease guests"
                      onClick={() => setPartySize((g) => Math.max(1, g - 1))}
                      className="w-7 h-7 rounded-full bg-[#F2F2F2] hover:bg-[#E5E5E5] flex items-center justify-center text-[#002B11] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-mono font-bold text-[#002B11] tabular-nums">
                      {partySize}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase guests"
                      onClick={() => setPartySize((g) => Math.min(20, g + 1))}
                      className="w-7 h-7 rounded-full bg-[#F2F2F2] hover:bg-[#E5E5E5] flex items-center justify-center text-[#002B11] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Add to Trip Bill CTA */}
                <div className="pt-3 border-t border-black/[0.08] space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-[#002B11]/70 font-medium tabular-nums">
                      {unitPrice > 0
                        ? `$${unitPrice} × ${partySize} ${
                            partySize === 1 ? 'guest' : 'guests'
                          }`
                        : `Table hold · ${partySize} ${
                            partySize === 1 ? 'guest' : 'guests'
                          }`}
                    </span>
                    <span className="text-lg font-display font-extrabold text-[#002B11] tabular-nums">
                      {unitPrice > 0
                        ? `$${estimatedTotal.toLocaleString()}`
                        : '$0'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleConfirmAdd}
                    className="w-full py-3.5 px-5 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white font-display font-bold text-sm transition-colors duration-150 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002B11]"
                  >
                    {unitPrice > 0
                      ? `Add to Trip Bill · $${estimatedTotal.toLocaleString()}`
                      : 'Add Table Request to Trip Bill'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
