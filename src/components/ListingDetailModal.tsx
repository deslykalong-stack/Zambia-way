import React, { useEffect, useState } from 'react';
import {
  Briefcase,
  Building2,
  Calendar,
  Car,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Star,
  Users,
  Utensils,
  X,
} from 'lucide-react';
import { CATEGORY_LABELS } from '../data/catalog';
import { Listing, SearchCriteria, TripItem } from '../types/booking';
import { BubbleRating } from './BubbleRating';
import { ListingArtwork } from './ListingArtwork';

interface ListingDetailModalProps {
  listing: Listing | null;
  search: SearchCriteria;
  defaultNights: number;
  onClose: () => void;
  onAddToTrip: (item: Omit<TripItem, 'cartItemId'>) => void;
}

export const ListingDetailModal: React.FC<ListingDetailModalProps> = ({
  listing,
  search,
  defaultNights,
  onClose,
  onAddToTrip,
}) => {
  const [selectedRoomId, setSelectedRoomId] = useState<string>('');
  const [selectedPackageId, setSelectedPackageId] = useState<string>('');
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>('');
  const [tripDirection, setTripDirection] = useState<'one-way' | 'round-trip'>('one-way');
  const [selectedDate, setSelectedDate] = useState<string>(search.checkIn);
  const [quantity, setQuantity] = useState<number>(1);

  useEffect(() => {
    if (!listing) return;
    setSelectedDate(search.checkIn);
    setSelectedPackageId(listing.packageOptions?.[0]?.id || '');

    if (listing.category === 'accommodation') {
      setSelectedRoomId(listing.roomOptions?.[0]?.id || '');
      setQuantity(Math.max(1, defaultNights));
    } else if (listing.category === 'transport') {
      if (listing.isCarHire) {
        setQuantity(Math.max(1, defaultNights));
      } else {
        setTripDirection('one-way');
        const neededVehicles = Math.max(
          1,
          Math.ceil(search.guests / (listing.passengerCapacity || 4))
        );
        setQuantity(neededVehicles);
      }
    } else if (listing.category === 'restaurants') {
      setSelectedTimeSlot(listing.timeSlots?.[1] || listing.timeSlots?.[0] || '19:00');
      setQuantity(Math.max(1, search.guests));
    } else {
      setQuantity(Math.max(1, search.guests));
    }
  }, [listing, search.checkIn, search.guests, defaultNights]);

  useEffect(() => {
    if (!listing) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [listing, onClose]);

  if (!listing) return null;

  const selectedRoom =
    listing.roomOptions?.find((r) => r.id === selectedRoomId) || listing.roomOptions?.[0];
  const selectedPackage =
    listing.packageOptions?.find((p) => p.id === selectedPackageId) ||
    listing.packageOptions?.[0];

  let unitPrice = selectedPackage ? selectedPackage.unitPrice : listing.basePrice;
  const unitLabel = listing.priceUnitLabel;
  let configurationSummary = '';
  let selectedOptionName: string | undefined = selectedPackage?.name;

  if (listing.category === 'accommodation') {
    unitPrice = selectedRoom ? selectedRoom.nightlyRate : listing.basePrice;
    selectedOptionName = selectedRoom?.name || listing.subcategory;
    configurationSummary = `${selectedOptionName} · Check-in ${selectedDate}`;
  } else if (listing.category === 'transport') {
    if (listing.isCarHire) {
      unitPrice = selectedPackage ? selectedPackage.unitPrice : listing.basePrice;
      selectedOptionName = selectedPackage?.name || listing.subcategory;
      configurationSummary = `${selectedOptionName} · Pickup ${selectedDate}`;
    } else {
      unitPrice =
        tripDirection === 'round-trip'
          ? listing.roundTripPrice || listing.basePrice * 2
          : listing.basePrice;
      selectedOptionName =
        tripDirection === 'round-trip' ? 'Round-Trip Transfer' : 'One-Way Transfer';
      configurationSummary = `${selectedOptionName} · ${listing.airportCode} ↔ ${listing.destinationShort} · ${selectedDate}`;
    }
  } else if (listing.category === 'restaurants') {
    configurationSummary = `${selectedPackage?.name || listing.subcategory} · ${selectedTimeSlot} seating · ${selectedDate}`;
  } else {
    configurationSummary = `${selectedPackage?.name || listing.duration || listing.subcategory} · ${selectedDate}`;
  }

  const lineTotal = unitPrice * quantity;
  const isPriceUnavailable =
    !selectedRoom &&
    !selectedPackage &&
    listing.basePrice <= 0 &&
    !listing.isIndicativeRate;

  const handleConfirmAdd = () => {
    onAddToTrip({
      listingId: listing.id,
      category: listing.category,
      title: listing.title,
      city: listing.city,
      imageUrl: listing.imageUrl,
      artworkVariant: listing.artworkVariant,
      unitPrice,
      quantity,
      unitLabel,
      configurationSummary,
      selectedDate,
      selectedOptionName,
      tripDirection:
        listing.category === 'transport' && !listing.isCarHire
          ? tripDirection
          : undefined,
      timeSlot: listing.category === 'restaurants' ? selectedTimeSlot : undefined,
    });
    onClose();
  };

  const getQuantityLabel = () => {
    if (listing.category === 'accommodation') return 'Number of Nights';
    if (listing.category === 'transport') {
      return listing.isCarHire ? 'Rental Days' : 'Number of Vehicles';
    }
    if (listing.category === 'events') return 'Number of Delegates';
    if (listing.category === 'restaurants' || listing.category === 'wellness') {
      return 'Number of Guests';
    }
    return 'Number of Travelers';
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-black/10 w-full max-w-4xl max-h-[92vh] overflow-hidden flex flex-col">
        {/* Top Modal Header */}
        <div className="px-5 sm:px-7 py-4 border-b border-black/[0.08] flex items-center justify-between gap-4 bg-white">
          <div className="min-w-0">
            <div className="flex items-center flex-wrap gap-2 text-xs font-medium text-[#002B11]/60">
              <span className="text-[#00AA6C] font-semibold">
                {CATEGORY_LABELS[listing.category]}
              </span>
              <span aria-hidden="true">·</span>
              <span>{listing.subcategory}</span>
              <span aria-hidden="true">·</span>
              <span>
                {listing.city} ({listing.neighborhood})
              </span>
            </div>
            <h2
              id="detail-modal-title"
              className="text-lg sm:text-xl font-display font-bold text-[#002B11] truncate mt-0.5"
            >
              {listing.title}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close listing details"
            className="w-9 h-9 rounded-full bg-[#F2F2F2] hover:bg-[#E5E5E5] flex items-center justify-center text-[#002B11] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto thin-scrollbar p-5 sm:p-7">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
            {/* Left 7 cols: Visual, Description, Inclusions, Reviews */}
            <div className="lg:col-span-7 space-y-6">
              <div className="rounded-xl overflow-hidden border border-black/[0.08]">
                <ListingArtwork listing={listing} aspectClass="aspect-[16/10]" />
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                  <div className="flex flex-wrap items-center gap-3">
                    {listing.reviewCount > 0 ? (
                      <BubbleRating
                        rating={listing.rating}
                        reviewCount={listing.reviewCount}
                        size="md"
                      />
                    ) : listing.category === 'accommodation' ? (
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#EDF8F3] border border-[#00AA6C]/25 text-xs font-bold text-[#002B11]">
                        New listing – Not yet rated
                      </span>
                    ) : null}
                    {typeof listing.officialStarRating === 'number' && (
                      <span className="inline-flex items-center gap-1 text-xs font-bold text-[#002B11] bg-[#F2F2F2] px-2.5 py-1 rounded-full tabular-nums">
                        <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                        {listing.officialStarRating}-Star Official Classification
                      </span>
                    )}
                    {typeof listing.bestValueRank === 'number' && (
                      <span className="text-xs font-bold text-[#00AA6C] tabular-nums">
                        Best-value #{listing.bestValueRank}
                      </span>
                    )}
                  </div>
                  {listing.freeCancellation && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00AA6C]">
                      <ShieldCheck className="w-4 h-4" />
                      Free cancellation available
                    </span>
                  )}
                </div>

                <p className="text-[15px] text-[#002B11]/85 leading-relaxed">
                  {listing.description}
                </p>

                {listing.verificationNote && (
                  <div className="mt-3 flex items-start gap-2 p-3 rounded-xl bg-[#F2F2F2] text-xs text-[#002B11]/75 leading-relaxed">
                    <Info className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                    <span>{listing.verificationNote}</span>
                  </div>
                )}

                {listing.isIndicativeRate && (
                  <div className="mt-3 flex items-start gap-2 p-3 rounded-xl bg-[#EDF6F1] border border-[#00AA6C]/20 text-xs text-[#002B11]/80 leading-relaxed">
                    <Info className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                    <span>
                      Indicative nightly rate from supplied Zambia accommodation data. Exact room inventory, live availability, and property policies are confirmed at booking.
                    </span>
                  </div>
                )}
              </div>

              {/* Transport Specs Strip */}
              {listing.category === 'transport' &&
                (listing.routeSummary || listing.passengerCapacity || listing.luggageCapacity) && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-xl bg-[#F2F2F2]/80 border border-black/[0.06]">
                    {listing.routeSummary && (
                      <div className="flex items-start gap-2.5">
                        <Car className="w-4 h-4 text-[#00AA6C] mt-0.5 shrink-0" />
                        <div>
                          <div className="text-xs font-semibold text-[#002B11]/60">
                            {listing.isCarHire ? 'Pickup & Mileage' : 'Coverage & Routes'}
                          </div>
                          <div className="text-sm font-semibold text-[#002B11]">
                            {listing.routeSummary}
                          </div>
                        </div>
                      </div>
                    )}
                    {(listing.passengerCapacity || listing.luggageCapacity) && (
                      <div className="flex items-start gap-2.5">
                        <Briefcase className="w-4 h-4 text-[#00AA6C] mt-0.5 shrink-0" />
                        <div>
                          <div className="text-xs font-semibold text-[#002B11]/60">
                            Capacity &amp; Luggage
                          </div>
                          <div className="text-sm font-semibold text-[#002B11]">
                            {listing.passengerCapacity
                              ? `${listing.passengerCapacity} passengers`
                              : ''}
                            {listing.passengerCapacity && listing.luggageCapacity ? ' · ' : ''}
                            {listing.luggageCapacity || ''}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                )}

              {/* Events Capacity Strip */}
              {listing.category === 'events' && listing.venueCapacity && (
                <div className="flex items-center gap-3 p-4 rounded-xl bg-[#F2F2F2]/80 border border-black/[0.06]">
                  <Building2 className="w-5 h-5 text-[#00AA6C] shrink-0" />
                  <div>
                    <div className="text-xs font-semibold text-[#002B11]/60">
                      Venue Capacity &amp; Configuration
                    </div>
                    <div className="text-sm font-semibold text-[#002B11]">
                      {listing.venueCapacity} · {listing.duration}
                    </div>
                  </div>
                </div>
              )}

              {/* Highlights & Inclusions */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 border-t border-black/[0.07]">
                <div>
                  <h3 className="text-sm font-display font-bold text-[#002B11] mb-2.5">
                    Experience Highlights
                  </h3>
                  <ul className="space-y-2">
                    {listing.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs sm:text-[13px] text-[#002B11]/80 leading-relaxed"
                      >
                        <MapPin className="w-3.5 h-3.5 text-[#00AA6C] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-display font-bold text-[#002B11] mb-2.5">
                    What’s Included
                  </h3>
                  <ul className="space-y-2">
                    {listing.inclusions.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-xs sm:text-[13px] text-[#002B11]/80 leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#00AA6C] mt-0.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Traveler Reviews */}
              {listing.reviews.length > 0 && (
                <div className="pt-4 border-t border-black/[0.08]">
                  <h3 className="text-sm font-display font-bold text-[#002B11] mb-3">
                    Recent Traveler Reviews
                  </h3>
                  <div className="space-y-3">
                    {listing.reviews.map((review) => (
                      <div
                        key={review.id}
                        className="p-4 rounded-xl bg-[#F2F2F2]/65 border border-black/[0.05]"
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <BubbleRating rating={review.rating} showNumeric={false} size="sm" />
                          <span className="text-[11px] text-[#002B11]/55">
                            {review.date}
                          </span>
                        </div>
                        <h4 className="text-sm font-bold text-[#002B11]">
                          {review.title}
                        </h4>
                        <p className="mt-1 text-xs sm:text-[13px] text-[#002B11]/75 leading-relaxed">
                          {review.comment}
                        </p>
                        <div className="mt-2 text-[11px] font-semibold text-[#002B11]/60">
                          {review.author} · {review.origin}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right 5 cols: Interactive Booking Configurator */}
            <div className="lg:col-span-5">
              <div className="sticky top-0 p-5 rounded-2xl bg-[#F2F2F2]/75 border border-black/[0.08] space-y-5">
                <div className="flex items-baseline justify-between border-b border-black/[0.08] pb-4 gap-2">
                  <div>
                    <span className="text-xs font-semibold text-[#002B11]/60 block">
                      Selected Rate
                    </span>
                    {isPriceUnavailable ? (
                      <div className="mt-0.5 text-lg font-display font-extrabold text-[#002B11]">
                        Price unavailable
                      </div>
                    ) : (
                      <div className="flex items-baseline gap-1 mt-0.5">
                        <span className="text-2xl font-display font-extrabold text-[#002B11] tabular-nums">
                          ${unitPrice}
                        </span>
                        <span className="text-xs font-medium text-[#002B11]/65">
                          / {unitLabel}
                        </span>
                      </div>
                    )}
                  </div>
                  {listing.reviewCount > 0 ? (
                    <BubbleRating rating={listing.rating} showNumeric size="sm" />
                  ) : listing.category === 'accommodation' ? (
                    <span className="text-[11px] font-bold text-[#00AA6C] shrink-0">
                      Not yet rated
                    </span>
                  ) : null}
                </div>

                {/* Accommodation Room / Pitch Selector */}
                {listing.category === 'accommodation' && listing.roomOptions && (
                  <div>
                    <label className="block text-xs font-bold text-[#002B11] mb-2">
                      Select Room / Camp Option
                    </label>
                    <div className="space-y-2">
                      {listing.roomOptions.map((room) => {
                        const selected = room.id === selectedRoom?.id;
                        return (
                          <button
                            key={room.id}
                            type="button"
                            onClick={() => setSelectedRoomId(room.id)}
                            className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                              selected
                                ? 'bg-white border-[#00AA6C] ring-1 ring-[#00AA6C]'
                                : 'bg-white/70 border-black/10 hover:border-black/25'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-[#002B11]">
                                {room.name}
                              </span>
                              <span className="text-xs font-mono font-bold text-[#00AA6C] tabular-nums">
                                ${room.nightlyRate}/nt
                              </span>
                            </div>
                            <div className="text-[11px] text-[#002B11]/60 mt-0.5">
                              {room.bedConfig} · Max {room.maxGuests} guests
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Airport Transfer Direction Toggle */}
                {listing.category === 'transport' &&
                  !listing.isCarHire &&
                  listing.basePrice > 0 && (
                    <div>
                      <label className="block text-xs font-bold text-[#002B11] mb-2">
                        Transfer Journey Type
                      </label>
                      <div className="grid grid-cols-2 gap-2 p-1 bg-white rounded-xl border border-black/10">
                        <button
                          type="button"
                          onClick={() => setTripDirection('one-way')}
                          className={`py-2 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                            tripDirection === 'one-way'
                              ? 'bg-[#002B11] text-white'
                              : 'text-[#002B11]/70 hover:text-[#002B11]'
                          }`}
                        >
                          One-Way (${listing.basePrice})
                        </button>
                        <button
                          type="button"
                          onClick={() => setTripDirection('round-trip')}
                          className={`py-2 px-3 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                            tripDirection === 'round-trip'
                              ? 'bg-[#002B11] text-white'
                              : 'text-[#002B11]/70 hover:text-[#002B11]'
                          }`}
                        >
                          Round-Trip (${listing.roundTripPrice || listing.basePrice * 2})
                        </button>
                      </div>
                    </div>
                  )}

                {/* Package / Vehicle / Tier Selector (Car Hire, Safaris, Dining, Events, Wellness) */}
                {listing.packageOptions && listing.packageOptions.length > 0 && (
                  <div>
                    <label className="block text-xs font-bold text-[#002B11] mb-2">
                      {listing.isCarHire
                        ? 'Select Vehicle Class'
                        : listing.category === 'restaurants'
                          ? 'Dining Package / Menu'
                          : 'Select Package Option'}
                    </label>
                    <div className="space-y-2">
                      {listing.packageOptions.map((pkg) => {
                        const selected = pkg.id === selectedPackage?.id;
                        return (
                          <button
                            key={pkg.id}
                            type="button"
                            onClick={() => setSelectedPackageId(pkg.id)}
                            className={`w-full text-left p-3 rounded-xl border transition-all cursor-pointer ${
                              selected
                                ? 'bg-white border-[#00AA6C] ring-1 ring-[#00AA6C]'
                                : 'bg-white/70 border-black/10 hover:border-black/25'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-bold text-[#002B11]">
                                {pkg.name}
                              </span>
                              <span className="text-xs font-mono font-bold text-[#00AA6C] tabular-nums">
                                ${pkg.unitPrice}/{unitLabel}
                              </span>
                            </div>
                            <div className="text-[11px] text-[#002B11]/60 mt-0.5">
                              {pkg.description}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Restaurant Time Slots */}
                {listing.category === 'restaurants' && listing.timeSlots && (
                  <div>
                    <label className="flex items-center gap-1.5 text-xs font-bold text-[#002B11] mb-2">
                      <Utensils className="w-3.5 h-3.5 text-[#00AA6C]" />
                      Table Time Slot
                    </label>
                    <div className="grid grid-cols-4 gap-1.5">
                      {listing.timeSlots.map((slot) => {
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
                )}

                {/* Preferred Date */}
                <div>
                  <label
                    htmlFor="detail-date"
                    className="flex items-center gap-1.5 text-xs font-bold text-[#002B11] mb-1.5"
                  >
                    <Calendar className="w-3.5 h-3.5 text-[#00AA6C]" />
                    {listing.category === 'accommodation'
                      ? 'Check-in Date'
                      : listing.category === 'transport'
                        ? 'Pickup Date'
                        : listing.category === 'events'
                          ? 'Event Date'
                          : 'Preferred Date'}
                  </label>
                  <input
                    id="detail-date"
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-white border border-black/10 text-sm font-semibold text-[#002B11] focus:outline-none focus:ring-2 focus:ring-[#00AA6C] tabular-nums"
                  />
                </div>

                {/* Quantity Stepper */}
                <div className="flex items-center justify-between bg-white px-3.5 py-2.5 rounded-xl border border-black/10">
                  <div className="flex items-center gap-2">
                    {listing.category === 'accommodation' || listing.isCarHire ? (
                      <Clock className="w-4 h-4 text-[#00AA6C]" />
                    ) : (
                      <Users className="w-4 h-4 text-[#00AA6C]" />
                    )}
                    <span className="text-xs font-bold text-[#002B11]">
                      {getQuantityLabel()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      aria-label="Decrease quantity"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      className="w-7 h-7 rounded-full bg-[#F2F2F2] hover:bg-[#E5E5E5] flex items-center justify-center text-[#002B11] cursor-pointer"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-8 text-center text-sm font-mono font-bold text-[#002B11] tabular-nums">
                      {quantity}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase quantity"
                      onClick={() => setQuantity((q) => Math.min(250, q + 1))}
                      className="w-7 h-7 rounded-full bg-[#F2F2F2] hover:bg-[#E5E5E5] flex items-center justify-center text-[#002B11] cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Line Subtotal Preview & Add CTA */}
                <div className="pt-3 border-t border-black/[0.08] space-y-3">
                  {isPriceUnavailable ? (
                    <>
                      <p className="text-xs text-[#002B11]/70 leading-relaxed">
                        {listing.category === 'transport'
                          ? 'Rates and live schedules were not supplied in the directory and are confirmed directly with the transport operator.'
                          : 'Nightly rate was not supplied for this property. Availability and exact pricing are confirmed with the booking partner.'}
                      </p>
                      <button
                        type="button"
                        disabled
                        className="w-full py-3.5 px-5 rounded-full bg-[#E5EAE6] text-[#002B11]/55 font-display font-bold text-sm cursor-not-allowed"
                      >
                        {listing.category === 'transport'
                          ? 'Confirm Rate with Provider'
                          : 'Price Unavailable'}
                      </button>
                    </>
                  ) : (
                    <>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-[#002B11]/70 font-medium tabular-nums">
                          ${unitPrice} × {quantity} {unitLabel}
                          {quantity > 1 ? 's' : ''}
                        </span>
                        <span className="text-lg font-display font-extrabold text-[#002B11] tabular-nums">
                          ${lineTotal.toLocaleString()}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={handleConfirmAdd}
                        className="w-full py-3.5 px-5 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white font-display font-bold text-sm transition-colors duration-150 shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002B11]"
                      >
                        Add to Trip Bill · ${lineTotal.toLocaleString()}
                      </button>
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
