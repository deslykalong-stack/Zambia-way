import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BedDouble,
  Binoculars,
  CalendarCheck,
  Car,
  Check,
  Compass,
  Heart,
  Home,
  Landmark,
  MapPin,
  Plus,
  Sparkles,
  Utensils,
} from 'lucide-react';
import { accommodationToListing } from '../data/accommodationData';
import { BEST_CITIES_ZAMBIA, DiscoveryItem } from '../data/discoveryData';
import {
  RestaurantEntry,
  restaurantToListing,
} from '../data/restaurantsData';
import { transportProviderToListing } from '../data/transportData';
import {
  Listing,
  ListingCity,
  SearchCriteria,
  TripItem,
} from '../types/booking';
import {
  estimateAvailabilityStatus,
  getDestinationHubBundle,
  topAttractionToDiscoveryItem,
} from '../utils/destinationMatcher';
import { BubbleRating } from './BubbleRating';

type HubSectionTab =
  | 'all'
  | 'stays'
  | 'restaurants'
  | 'things-to-do'
  | 'transport'
  | 'safaris'
  | 'attractions';

interface DestinationHubPageProps {
  destinationName: string;
  search: SearchCriteria;
  nightsCount: number;
  favouriteIds: Set<string>;
  inTripListingIds: Set<string>;
  onSelectDestination: (destinationName: string) => void;
  onToggleFavourite: (id: string) => void;
  onSelectListing: (listing: Listing) => void;
  onSelectRestaurant: (restaurant: RestaurantEntry) => void;
  onSelectDiscoveryItem: (item: DiscoveryItem) => void;
  onQuickAddToTrip: (item: Omit<TripItem, 'cartItemId'>) => void;
  onPlanTripHere: (destinationName: string) => void;
  onOpenCategoryPage: (
    page: 'places-to-stay' | 'restaurants' | 'top-things-to-do' | 'transport'
  ) => void;
  onNavigateHome: () => void;
}

export const DestinationHubPage: React.FC<DestinationHubPageProps> = ({
  destinationName,
  search,
  nightsCount,
  favouriteIds,
  inTripListingIds,
  onSelectDestination,
  onToggleFavourite,
  onSelectListing,
  onSelectRestaurant,
  onSelectDiscoveryItem,
  onQuickAddToTrip,
  onPlanTripHere,
  onOpenCategoryPage,
  onNavigateHome,
}) => {
  const [activeTab, setActiveTab] = useState<HubSectionTab>('all');
  const [checkedAvailabilityIds, setCheckedAvailabilityIds] = useState<
    Record<string, { status: string; note: string }>
  >({});

  const bundle = useMemo(
    () => getDestinationHubBundle(destinationName),
    [destinationName]
  );

  const handleCheckAvailability = (
    id: string,
    hasPrice: boolean,
    rating?: number | null
  ) => {
    const res = estimateAvailabilityStatus(hasPrice, rating);
    setCheckedAvailabilityIds((prev) => ({
      ...prev,
      [id]: { status: res.status, note: res.note },
    }));
  };

  const renderAvailabilityNotice = (id: string) => {
    const checked = checkedAvailabilityIds[id];
    if (!checked) return null;
    return (
      <div className="mt-2 px-3 py-2 rounded-xl bg-[#EDF8F3] border border-[#00AA6C]/25 text-[11px] text-[#002B11]">
        <span className="font-bold text-[#00AA6C]">{checked.status}: </span>
        <span>{checked.note}</span>
      </div>
    );
  };

  const tabs: { id: HubSectionTab; label: string; count: number }[] = [
    {
      id: 'all',
      label: `All in ${bundle.destinationName}`,
      count:
        bundle.stays.length +
        bundle.restaurants.length +
        bundle.thingsToDo.length +
        bundle.transport.length,
    },
    { id: 'stays', label: 'Places to Stay', count: bundle.stays.length },
    { id: 'restaurants', label: 'Restaurants', count: bundle.restaurants.length },
    { id: 'things-to-do', label: 'Things to Do', count: bundle.thingsToDo.length },
    { id: 'transport', label: 'Transport Services', count: bundle.transport.length },
    {
      id: 'safaris',
      label: 'Safaris & Wildlife',
      count: bundle.safarisWildlife.length,
    },
    {
      id: 'attractions',
      label: 'Popular Attractions',
      count: bundle.popularAttractions.length,
    },
  ];

  const showSection = (section: HubSectionTab) =>
    activeTab === 'all' || activeTab === section;

  const displayedStays =
    activeTab === 'all' ? bundle.stays.slice(0, 6) : bundle.stays;
  const displayedRestaurants =
    activeTab === 'all' ? bundle.restaurants.slice(0, 6) : bundle.restaurants;
  const displayedThings =
    activeTab === 'all' ? bundle.thingsToDo.slice(0, 6) : bundle.thingsToDo;
  const displayedTransport =
    activeTab === 'all' ? bundle.transport.slice(0, 6) : bundle.transport;
  const displayedSafaris =
    activeTab === 'all'
      ? bundle.safarisWildlife.slice(0, 6)
      : bundle.safarisWildlife;
  const displayedAttractions =
    activeTab === 'all'
      ? bundle.popularAttractions.slice(0, 6)
      : bundle.popularAttractions;

  return (
    <div className="bg-white min-h-screen pb-24 lg:pb-14">
      {/* Top Breadcrumb & Destination Selector Bar */}
      <div className="border-b border-black/[0.07] bg-[#F8FAF8]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-[#002B11]/65"
          >
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1 hover:text-[#002B11] transition-colors cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 text-[#00AA6C]" />
              <span>Discover Zambia</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#002B11]">
              Explore {bundle.destinationName}
            </span>
          </nav>

          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar max-w-full">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#002B11]/55 shrink-0">
              Switch Destination:
            </span>
            {BEST_CITIES_ZAMBIA.slice(0, 7).map((city) => {
              const active =
                city.name.toLowerCase() ===
                bundle.destinationName.toLowerCase();
              return (
                <button
                  key={city.id}
                  type="button"
                  onClick={() => {
                    setActiveTab('all');
                    onSelectDestination(city.name);
                  }}
                  className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#002B11] text-white'
                      : 'bg-white border border-black/10 text-[#002B11] hover:border-[#00AA6C]'
                  }`}
                >
                  {city.name}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Destination Hero Summary */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-8">
        <div className="relative rounded-2xl overflow-hidden bg-[#002B11] border border-black/10 grid grid-cols-1 lg:grid-cols-12">
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-5 text-white">
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-[#34E0A1]">
                <MapPin className="w-3.5 h-3.5" />
                <span>{bundle.highlight.province}</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-display font-extrabold tracking-tight text-white">
                Explore {bundle.destinationName}
              </h1>
              <p className="text-sm sm:text-base font-medium text-[#34E0A1]">
                {bundle.highlight.tagline}
              </p>
              <p className="text-xs sm:text-sm text-white/80 leading-relaxed max-w-2xl">
                {bundle.highlight.description}
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 border-t border-white/15 text-xs">
              <div>
                <div className="font-mono text-lg font-extrabold text-[#34E0A1] tabular-nums">
                  {bundle.stays.length}
                </div>
                <div className="text-white/75">Places to Stay</div>
              </div>
              <div>
                <div className="font-mono text-lg font-extrabold text-[#34E0A1] tabular-nums">
                  {bundle.restaurants.length}
                </div>
                <div className="text-white/75">Restaurants</div>
              </div>
              <div>
                <div className="font-mono text-lg font-extrabold text-[#34E0A1] tabular-nums">
                  {bundle.thingsToDo.length}
                </div>
                <div className="text-white/75">Things to Do</div>
              </div>
              <div>
                <div className="font-mono text-lg font-extrabold text-[#34E0A1] tabular-nums">
                  {bundle.transport.length}
                </div>
                <div className="text-white/75">Transport Options</div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onPlanTripHere(bundle.destinationName)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white font-display font-bold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Plan a Trip to {bundle.destinationName}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenCategoryPage('places-to-stay')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Browse All Zambia Stays
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full">
            <img
              src={
                bundle.highlight.imageUrl ||
                '/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg'
              }
              alt={`${bundle.destinationName}, Zambia`}
              className="w-full h-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t lg:bg-gradient-to-r from-[#002B11]/60 via-transparent to-transparent"
            />
          </div>
        </div>
      </section>

      {/* Filter Tabs */}
      <div className="sticky top-16 z-20 bg-white/95 backdrop-blur-md border-y border-black/[0.08]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#002B11] text-white'
                    : 'bg-[#F2F2F2] hover:bg-[#E5ECE7] text-[#002B11]'
                }`}
              >
                <span>{tab.label}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? 'text-[#34E0A1]' : 'text-[#00AA6C]'
                  }`}
                >
                  ({tab.count})
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Curated Sections for Destination */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
        {/* 1. Places to Stay */}
        {showSection('stays') && (
          <section aria-labelledby="hub-stays-heading" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2
                  id="hub-stays-heading"
                  className="text-xl sm:text-2xl font-display font-extrabold text-[#002B11] flex items-center gap-2"
                >
                  <BedDouble className="w-5 h-5 text-[#00AA6C]" />
                  <span>Places to Stay in {bundle.destinationName}</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#002B11]/65 mt-0.5">
                  Hotels, riverside lodges, and guest houses matched to {bundle.destinationName}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenCategoryPage('places-to-stay')}
                className="text-xs font-bold text-[#002B11] hover:text-[#00AA6C] underline underline-offset-4 cursor-pointer"
              >
                Full Accommodation Directory
              </button>
            </div>

            {displayedStays.length === 0 ? (
              <p className="text-sm text-[#002B11]/65 py-4">
                No direct matches listed yet; explore nearby provincial lodges in the Places to Stay directory.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {displayedStays.map((stay) => {
                  const listing = accommodationToListing(stay);
                  const isFav = favouriteIds.has(stay.id);
                  const isInTrip = inTripListingIds.has(stay.id);
                  const rate = stay.pricePerNight ?? listing.basePrice;
                  return (
                    <article
                      key={stay.id}
                      className="bg-white rounded-2xl border border-black/[0.08] overflow-hidden flex flex-col hover:shadow-md transition-shadow"
                    >
                      <div className="relative aspect-[4/3] bg-[#E9EFEA] overflow-hidden">
                        <img
                          src={
                            stay.images[0] ||
                            '/src/assets/images/hotels/01_stayeasy_lusaka.jpg'
                          }
                          alt={stay.name}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => onToggleFavourite(stay.id)}
                          aria-pressed={isFav}
                          aria-label={
                            isFav
                              ? `Remove ${stay.name} from favourites`
                              : `Save ${stay.name} to favourites`
                          }
                          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-sm cursor-pointer ${
                            isFav
                              ? 'bg-[#002B11] text-[#34E0A1]'
                              : 'bg-white/95 text-[#002B11]'
                          }`}
                        >
                          <Heart
                            className="w-4 h-4"
                            fill={isFav ? 'currentColor' : 'none'}
                          />
                        </button>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div className="space-y-1.5">
                          <div className="text-[11px] font-semibold text-[#002B11]/65">
                            {stay.propertyType} · {stay.city}
                          </div>
                          <h3 className="text-base font-display font-bold text-[#002B11] leading-snug">
                            {stay.name}
                          </h3>
                          {stay.rating > 0 && (
                            <BubbleRating
                              rating={stay.rating}
                              reviewCount={stay.reviewCount}
                              size="sm"
                            />
                          )}
                          <p className="text-xs text-[#002B11]/70 line-clamp-2">
                            {stay.description}
                          </p>
                          {renderAvailabilityNotice(stay.id)}
                        </div>

                        <div className="pt-3 border-t border-black/[0.06] space-y-2.5">
                          <div className="flex items-baseline justify-between">
                            <span className="text-xs text-[#002B11]/65">
                              {stay.pricePerNight !== null
                                ? 'Nightly rate'
                                : 'Indicative quote rate'}
                            </span>
                            <span className="font-mono text-base font-extrabold text-[#002B11] tabular-nums">
                              ${rate}{' '}
                              <span className="text-xs font-normal text-[#002B11]/60">
                                / night
                              </span>
                            </span>
                          </div>
                          <div className="grid grid-cols-3 gap-1.5">
                            <button
                              type="button"
                              onClick={() => onSelectListing(listing)}
                              className="px-2.5 py-2 rounded-full border border-black/15 hover:border-[#002B11] text-[11px] font-bold text-[#002B11] cursor-pointer"
                            >
                              View Details
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleCheckAvailability(
                                  stay.id,
                                  stay.pricePerNight !== null,
                                  stay.rating
                                )
                              }
                              className="px-2.5 py-2 rounded-full border border-[#00AA6C]/35 bg-[#EDF8F3] hover:bg-[#DFF3EA] text-[11px] font-bold text-[#002B11] cursor-pointer"
                            >
                              Check Avail.
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onQuickAddToTrip({
                                  listingId: stay.id,
                                  category: 'accommodation',
                                  title: stay.name,
                                  city: (stay.city || bundle.destinationName) as ListingCity,
                                  imageUrl: stay.images[0],
                                  unitPrice: rate,
                                  quantity: nightsCount,
                                  unitLabel: 'night',
                                  configurationSummary: `${stay.propertyType} · Check-in ${search.checkIn}`,
                                  selectedDate: search.checkIn,
                                  selectedOptionName: stay.propertyType,
                                })
                              }
                              className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white text-[11px] font-extrabold transition-colors cursor-pointer"
                            >
                              {isInTrip ? (
                                <>
                                  <Check className="w-3 h-3" />
                                  <span>In Trip</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3 h-3" />
                                  <span>Add to Bill</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* 2. Restaurants */}
        {showSection('restaurants') && (
          <section aria-labelledby="hub-restaurants-heading" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2
                  id="hub-restaurants-heading"
                  className="text-xl sm:text-2xl font-display font-extrabold text-[#002B11] flex items-center gap-2"
                >
                  <Utensils className="w-5 h-5 text-[#00AA6C]" />
                  <span>Restaurants in {bundle.destinationName}</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#002B11]/65 mt-0.5">
                  Terraces, riverside dining, cafés and Zambian culinary spots.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenCategoryPage('restaurants')}
                className="text-xs font-bold text-[#002B11] hover:text-[#00AA6C] underline underline-offset-4 cursor-pointer"
              >
                Full Restaurants Directory
              </button>
            </div>

            {displayedRestaurants.length === 0 ? (
              <p className="text-sm text-[#002B11]/65 py-4">
                Dining spots for this corridor can be browsed in the Restaurants in Zambia directory.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {displayedRestaurants.map((rest) => {
                  const isFav = favouriteIds.has(rest.id);
                  const isInTrip = inTripListingIds.has(rest.id);
                  const listing = restaurantToListing(rest);
                  const diningOpt = rest.diningOptions[0];
                  const unitPrice = diningOpt ? diningOpt.unitPrice : 25;
                  return (
                    <article
                      key={rest.id}
                      className="bg-white rounded-2xl border border-black/[0.08] overflow-hidden flex flex-col hover:shadow-md transition-shadow"
                    >
                      <div className="relative aspect-[4/3] bg-[#E9EFEA] overflow-hidden">
                        <img
                          src={
                            rest.images[0] ||
                            '/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg'
                          }
                          alt={rest.name}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => onToggleFavourite(rest.id)}
                          aria-pressed={isFav}
                          aria-label="Toggle favourite"
                          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-sm cursor-pointer ${
                            isFav
                              ? 'bg-[#002B11] text-[#34E0A1]'
                              : 'bg-white/95 text-[#002B11]'
                          }`}
                        >
                          <Heart
                            className="w-4 h-4"
                            fill={isFav ? 'currentColor' : 'none'}
                          />
                        </button>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div className="space-y-1.5">
                          <div className="text-[11px] font-semibold text-[#002B11]/65">
                            {rest.cuisineLabel} · {rest.neighborhood}
                          </div>
                          <h3 className="text-base font-display font-bold text-[#002B11] leading-snug">
                            {rest.name}
                          </h3>
                          {rest.rating !== null && (
                            <BubbleRating
                              rating={rest.rating}
                              reviewCount={rest.reviewCount ?? undefined}
                              size="sm"
                            />
                          )}
                          <p className="text-xs text-[#002B11]/70 line-clamp-2">
                            {rest.shortDescription}
                          </p>
                          {renderAvailabilityNotice(rest.id)}
                        </div>

                        <div className="pt-3 border-t border-black/[0.06] space-y-2.5">
                          <div className="flex items-baseline justify-between">
                            <span className="text-xs text-[#002B11]/65">
                              {diningOpt?.name || 'Table & Tasting Estimate'}
                            </span>
                            <span className="font-mono text-base font-extrabold text-[#002B11] tabular-nums">
                              ${unitPrice}{' '}
                              <span className="text-xs font-normal text-[#002B11]/60">
                                / guest
                              </span>
                            </span>
                          </div>
                          <div className="grid grid-cols-3 gap-1.5">
                            <button
                              type="button"
                              onClick={() => onSelectRestaurant(rest)}
                              className="px-2.5 py-2 rounded-full border border-black/15 hover:border-[#002B11] text-[11px] font-bold text-[#002B11] cursor-pointer"
                            >
                              View Details
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleCheckAvailability(
                                  rest.id,
                                  true,
                                  rest.rating
                                )
                              }
                              className="px-2.5 py-2 rounded-full border border-[#00AA6C]/35 bg-[#EDF8F3] hover:bg-[#DFF3EA] text-[11px] font-bold text-[#002B11] cursor-pointer"
                            >
                              Check Table
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onQuickAddToTrip({
                                  listingId: rest.id,
                                  category: 'restaurants',
                                  title: rest.name,
                                  city: listing.city,
                                  imageUrl: rest.images[0],
                                  unitPrice,
                                  quantity: search.guests,
                                  unitLabel: 'guest',
                                  configurationSummary: `${diningOpt?.name || rest.cuisineLabel} · ${rest.timeSlots[0] || '19:00'} · ${search.checkIn}`,
                                  selectedDate: search.checkIn,
                                  selectedOptionName: diningOpt?.name,
                                  timeSlot: rest.timeSlots[0] || '19:00',
                                })
                              }
                              className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white text-[11px] font-extrabold transition-colors cursor-pointer"
                            >
                              {isInTrip ? (
                                <>
                                  <Check className="w-3 h-3" />
                                  <span>In Trip</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3 h-3" />
                                  <span>Add to Bill</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* 3. Transport Services */}
        {showSection('transport') && (
          <section aria-labelledby="hub-transport-heading" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2
                  id="hub-transport-heading"
                  className="text-xl sm:text-2xl font-display font-extrabold text-[#002B11] flex items-center gap-2"
                >
                  <Car className="w-5 h-5 text-[#00AA6C]" />
                  <span>Transport Services in {bundle.destinationName}</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#002B11]/65 mt-0.5">
                  Airport transfers, 4x4 safari rentals, domestic flights, and intercity shuttles.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenCategoryPage('transport')}
                className="text-xs font-bold text-[#002B11] hover:text-[#00AA6C] underline underline-offset-4 cursor-pointer"
              >
                Full Transport Directory
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {displayedTransport.map((tr) => {
                const listing = transportProviderToListing(tr);
                const isFav = favouriteIds.has(tr.id);
                const isInTrip = inTripListingIds.has(tr.id);
                const unitPrice = tr.priceAmount ?? (listing.basePrice || 75);
                return (
                  <article
                    key={tr.id}
                    className="bg-white rounded-2xl border border-black/[0.08] overflow-hidden flex flex-col hover:shadow-md transition-shadow"
                  >
                    <div className="relative aspect-[16/10] bg-[#E9EFEA] overflow-hidden">
                      <img
                        src={
                          tr.imageUrl ||
                          '/src/assets/images/transfer_safari_4x4_1795960068355.jpg'
                        }
                        alt={tr.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => onToggleFavourite(tr.id)}
                        aria-pressed={isFav}
                        aria-label="Toggle favourite"
                        className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-sm cursor-pointer ${
                          isFav
                            ? 'bg-[#002B11] text-[#34E0A1]'
                            : 'bg-white/95 text-[#002B11]'
                        }`}
                      >
                        <Heart
                          className="w-4 h-4"
                          fill={isFav ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-[#00AA6C]">
                          {tr.primaryCategoryLabel}
                        </div>
                        <h3 className="text-base font-display font-bold text-[#002B11] leading-snug">
                          {tr.name}
                        </h3>
                        <p className="text-xs text-[#002B11]/65 flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
                          <span>{tr.locationLabel}</span>
                        </p>
                        <p className="text-xs text-[#002B11]/70 line-clamp-2">
                          {tr.shortDescription}
                        </p>
                        {renderAvailabilityNotice(tr.id)}
                      </div>

                      <div className="pt-3 border-t border-black/[0.06] space-y-2.5">
                        <div className="flex items-baseline justify-between">
                          <span className="text-xs text-[#002B11]/65">
                            {tr.priceAmount !== null
                              ? 'Published rate'
                              : 'Estimated charter/transfer'}
                          </span>
                          <span className="font-mono text-base font-extrabold text-[#002B11] tabular-nums">
                            ${unitPrice}{' '}
                            <span className="text-xs font-normal text-[#002B11]/60">
                              / {tr.priceUnitLabel || listing.priceUnitLabel}
                            </span>
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                          <button
                            type="button"
                            onClick={() => onSelectListing(listing)}
                            className="px-2.5 py-2 rounded-full border border-black/15 hover:border-[#002B11] text-[11px] font-bold text-[#002B11] cursor-pointer"
                          >
                            View Details
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleCheckAvailability(
                                tr.id,
                                tr.priceAmount !== null,
                                tr.rating
                              )
                            }
                            className="px-2.5 py-2 rounded-full border border-[#00AA6C]/35 bg-[#EDF8F3] hover:bg-[#DFF3EA] text-[11px] font-bold text-[#002B11] cursor-pointer"
                          >
                            Check Avail.
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onQuickAddToTrip({
                                listingId: tr.id,
                                category: 'transport',
                                title: tr.name,
                                city: listing.city,
                                imageUrl: tr.imageUrl,
                                unitPrice,
                                quantity: 1,
                                unitLabel:
                                  tr.priceUnitLabel || listing.priceUnitLabel,
                                configurationSummary: `${tr.primaryCategoryLabel} · ${search.checkIn}`,
                                selectedDate: search.checkIn,
                                selectedOptionName: tr.primaryCategoryLabel,
                              })
                            }
                            className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white text-[11px] font-extrabold transition-colors cursor-pointer"
                          >
                            {isInTrip ? (
                              <>
                                <Check className="w-3 h-3" />
                                <span>In Trip</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3 h-3" />
                                <span>Add to Bill</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* 4. Things to Do */}
        {showSection('things-to-do') && (
          <section aria-labelledby="hub-things-heading" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2
                  id="hub-things-heading"
                  className="text-xl sm:text-2xl font-display font-extrabold text-[#002B11] flex items-center gap-2"
                >
                  <Compass className="w-5 h-5 text-[#00AA6C]" />
                  <span>Things to Do in {bundle.destinationName}</span>
                </h2>
                <p className="text-xs sm:text-sm text-[#002B11]/65 mt-0.5">
                  Top-rated tours, river activities, heritage landmarks & excursions.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onOpenCategoryPage('top-things-to-do')}
                className="text-xs font-bold text-[#002B11] hover:text-[#00AA6C] underline underline-offset-4 cursor-pointer"
              >
                Full Things to Do Directory
              </button>
            </div>

            {displayedThings.length === 0 ? (
              <p className="text-sm text-[#002B11]/65 py-4">
                Browse the full Top Things to Do in Zambia directory for nearby regional experiences.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {displayedThings.map((entry) => {
                  const item = topAttractionToDiscoveryItem(entry);
                  const isFav = favouriteIds.has(entry.id);
                  const isInTrip = inTripListingIds.has(entry.id);
                  return (
                    <article
                      key={entry.id}
                      className="bg-white rounded-2xl border border-black/[0.08] overflow-hidden flex flex-col hover:shadow-md transition-shadow"
                    >
                      <div className="relative aspect-[4/3] bg-[#E9EFEA] overflow-hidden">
                        <img
                          src={entry.imageUrl}
                          alt={entry.name}
                          loading="lazy"
                          className="w-full h-full object-cover"
                        />
                        <button
                          type="button"
                          onClick={() => onToggleFavourite(entry.id)}
                          aria-pressed={isFav}
                          aria-label="Toggle favourite"
                          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-sm cursor-pointer ${
                            isFav
                              ? 'bg-[#002B11] text-[#34E0A1]'
                              : 'bg-white/95 text-[#002B11]'
                          }`}
                        >
                          <Heart
                            className="w-4 h-4"
                            fill={isFav ? 'currentColor' : 'none'}
                          />
                        </button>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div className="space-y-1.5">
                          <div className="text-[11px] font-semibold text-[#002B11]/65">
                            {entry.categoryLabel}
                          </div>
                          <h3 className="text-base font-display font-bold text-[#002B11] leading-snug">
                            {entry.name}
                          </h3>
                          {entry.rating && (
                            <BubbleRating
                              rating={entry.rating}
                              reviewCount={entry.reviewCount}
                              size="sm"
                            />
                          )}
                          <p className="text-xs text-[#002B11]/70 line-clamp-2">
                            {entry.shortDescription || item.summary}
                          </p>
                          {renderAvailabilityNotice(entry.id)}
                        </div>

                        <div className="pt-3 border-t border-black/[0.06] space-y-2.5">
                          <div className="flex items-baseline justify-between">
                            <span className="text-xs text-[#002B11]/65">
                              Experience estimate
                            </span>
                            <span className="font-mono text-base font-extrabold text-[#002B11] tabular-nums">
                              ${item.estimatedPrice}{' '}
                              <span className="text-xs font-normal text-[#002B11]/60">
                                / {item.unitLabel}
                              </span>
                            </span>
                          </div>
                          <div className="grid grid-cols-3 gap-1.5">
                            <button
                              type="button"
                              onClick={() => onSelectDiscoveryItem(item)}
                              className="px-2.5 py-2 rounded-full border border-black/15 hover:border-[#002B11] text-[11px] font-bold text-[#002B11] cursor-pointer"
                            >
                              View Details
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                handleCheckAvailability(
                                  entry.id,
                                  Boolean(entry.waysToExperience?.length),
                                  entry.rating
                                )
                              }
                              className="px-2.5 py-2 rounded-full border border-[#00AA6C]/35 bg-[#EDF8F3] hover:bg-[#DFF3EA] text-[11px] font-bold text-[#002B11] cursor-pointer"
                            >
                              Check Avail.
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                onQuickAddToTrip({
                                  listingId: entry.id,
                                  category: item.bookingCategory,
                                  title: entry.name,
                                  city: bundle.destinationName as ListingCity,
                                  imageUrl: entry.imageUrl,
                                  unitPrice: item.estimatedPrice,
                                  quantity: search.guests,
                                  unitLabel: item.unitLabel,
                                  configurationSummary: `${entry.categoryLabel} · ${search.checkIn}`,
                                  selectedDate: search.checkIn,
                                  selectedOptionName: entry.categoryLabel,
                                })
                              }
                              className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white text-[11px] font-extrabold transition-colors cursor-pointer"
                            >
                              {isInTrip ? (
                                <>
                                  <Check className="w-3 h-3" />
                                  <span>In Trip</span>
                                </>
                              ) : (
                                <>
                                  <Plus className="w-3 h-3" />
                                  <span>Add to Bill</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* 5. Safaris & Wildlife Experiences */}
        {showSection('safaris') && displayedSafaris.length > 0 && (
          <section aria-labelledby="hub-safaris-heading" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2
                  id="hub-safaris-heading"
                  className="text-xl sm:text-2xl font-display font-extrabold text-[#002B11] flex items-center gap-2"
                >
                  <Binoculars className="w-5 h-5 text-[#00AA6C]" />
                  <span>
                    Safaris and Wildlife Experiences in {bundle.destinationName}
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-[#002B11]/65 mt-0.5">
                  Game drives, walking safaris, river expeditions & wildlife reserves.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {displayedSafaris.map((item) => {
                const isFav = favouriteIds.has(item.id);
                const isInTrip = inTripListingIds.has(item.id);
                return (
                  <article
                    key={`saf-${item.id}`}
                    className="bg-white rounded-2xl border border-black/[0.08] overflow-hidden flex flex-col hover:shadow-md transition-shadow"
                  >
                    <div className="relative aspect-[4/3] bg-[#E9EFEA] overflow-hidden">
                      <img
                        src={
                          item.imageUrl ||
                          '/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg'
                        }
                        alt={item.title}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => onToggleFavourite(item.id)}
                        aria-pressed={isFav}
                        aria-label="Toggle favourite"
                        className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-sm cursor-pointer ${
                          isFav
                            ? 'bg-[#002B11] text-[#34E0A1]'
                            : 'bg-white/95 text-[#002B11]'
                        }`}
                      >
                        <Heart
                          className="w-4 h-4"
                          fill={isFav ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="text-[11px] font-semibold text-[#00AA6C]">
                          {item.category} · {item.location}
                        </div>
                        <h3 className="text-base font-display font-bold text-[#002B11]">
                          {item.title}
                        </h3>
                        <BubbleRating
                          rating={item.rating}
                          reviewCount={item.reviewCount}
                          size="sm"
                        />
                        <p className="text-xs text-[#002B11]/70 line-clamp-2">
                          {item.summary}
                        </p>
                        {renderAvailabilityNotice(`saf-${item.id}`)}
                      </div>
                      <div className="pt-3 border-t border-black/[0.06] space-y-2.5">
                        <div className="flex items-baseline justify-between">
                          <span className="text-xs text-[#002B11]/65">
                            Safari rate estimate
                          </span>
                          <span className="font-mono text-base font-extrabold text-[#002B11] tabular-nums">
                            ${item.estimatedPrice}{' '}
                            <span className="text-xs font-normal text-[#002B11]/60">
                              / {item.unitLabel}
                            </span>
                          </span>
                        </div>
                        <div className="grid grid-cols-3 gap-1.5">
                          <button
                            type="button"
                            onClick={() => onSelectDiscoveryItem(item)}
                            className="px-2.5 py-2 rounded-full border border-black/15 hover:border-[#002B11] text-[11px] font-bold text-[#002B11] cursor-pointer"
                          >
                            View Details
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleCheckAvailability(
                                `saf-${item.id}`,
                                true,
                                item.rating
                              )
                            }
                            className="px-2.5 py-2 rounded-full border border-[#00AA6C]/35 bg-[#EDF8F3] text-[11px] font-bold text-[#002B11] cursor-pointer"
                          >
                            Check Avail.
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onQuickAddToTrip({
                                listingId: item.id,
                                category: item.bookingCategory,
                                title: item.title,
                                city: bundle.destinationName as ListingCity,
                                imageUrl: item.imageUrl,
                                unitPrice: item.estimatedPrice,
                                quantity: search.guests,
                                unitLabel: item.unitLabel,
                                configurationSummary: `${item.category} · ${search.checkIn}`,
                                selectedDate: search.checkIn,
                                selectedOptionName: item.category,
                              })
                            }
                            className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white text-[11px] font-extrabold transition-colors cursor-pointer"
                          >
                            {isInTrip ? (
                              <>
                                <Check className="w-3 h-3" />
                                <span>In Trip</span>
                              </>
                            ) : (
                              <>
                                <Plus className="w-3 h-3" />
                                <span>Add to Bill</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* 6. Popular Attractions */}
        {activeTab === 'attractions' && displayedAttractions.length > 0 && (
          <section aria-labelledby="hub-attractions-heading" className="space-y-4">
            <h2
              id="hub-attractions-heading"
              className="text-xl sm:text-2xl font-display font-extrabold text-[#002B11] flex items-center gap-2"
            >
              <Landmark className="w-5 h-5 text-[#00AA6C]" />
              <span>Popular Attractions in {bundle.destinationName}</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {displayedAttractions.map((entry) => {
                const item = topAttractionToDiscoveryItem(entry);
                const isFav = favouriteIds.has(entry.id);
                const isInTrip = inTripListingIds.has(entry.id);
                return (
                  <article
                    key={`att-${entry.id}`}
                    className="bg-white rounded-2xl border border-black/[0.08] overflow-hidden flex flex-col hover:shadow-md transition-shadow"
                  >
                    <div className="relative aspect-[4/3] bg-[#E9EFEA] overflow-hidden">
                      <img
                        src={entry.imageUrl}
                        alt={entry.name}
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() => onToggleFavourite(entry.id)}
                        aria-pressed={isFav}
                        aria-label="Toggle favourite"
                        className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-sm cursor-pointer ${
                          isFav
                            ? 'bg-[#002B11] text-[#34E0A1]'
                            : 'bg-white/95 text-[#002B11]'
                        }`}
                      >
                        <Heart
                          className="w-4 h-4"
                          fill={isFav ? 'currentColor' : 'none'}
                        />
                      </button>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                      <div className="space-y-1.5">
                        <div className="text-[11px] font-semibold text-[#00AA6C]">
                          {entry.categoryLabel}
                        </div>
                        <h3 className="text-base font-display font-bold text-[#002B11]">
                          {entry.name}
                        </h3>
                        {entry.rating && (
                          <BubbleRating
                            rating={entry.rating}
                            reviewCount={entry.reviewCount}
                            size="sm"
                          />
                        )}
                        <p className="text-xs text-[#002B11]/70 line-clamp-2">
                          {entry.shortDescription || item.summary}
                        </p>
                      </div>
                      <div className="pt-3 border-t border-black/[0.06] grid grid-cols-3 gap-1.5">
                        <button
                          type="button"
                          onClick={() => onSelectDiscoveryItem(item)}
                          className="px-2.5 py-2 rounded-full border border-black/15 text-[11px] font-bold text-[#002B11] cursor-pointer"
                        >
                          View Details
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            handleCheckAvailability(entry.id, true, entry.rating)
                          }
                          className="px-2.5 py-2 rounded-full border border-[#00AA6C]/35 bg-[#EDF8F3] text-[11px] font-bold text-[#002B11] cursor-pointer"
                        >
                          Check Avail.
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onQuickAddToTrip({
                              listingId: entry.id,
                              category: item.bookingCategory,
                              title: entry.name,
                              city: bundle.destinationName as ListingCity,
                              imageUrl: entry.imageUrl,
                              unitPrice: item.estimatedPrice,
                              quantity: search.guests,
                              unitLabel: item.unitLabel,
                              configurationSummary: `${entry.categoryLabel} · ${search.checkIn}`,
                              selectedDate: search.checkIn,
                              selectedOptionName: entry.categoryLabel,
                            })
                          }
                          className="inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white text-[11px] font-extrabold cursor-pointer"
                        >
                          {isInTrip ? (
                            <>
                              <Check className="w-3 h-3" />
                              <span>In Trip</span>
                            </>
                          ) : (
                            <>
                              <Plus className="w-3 h-3" />
                              <span>Add to Bill</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Bottom Pillar Conversion Strip */}
        <section className="rounded-2xl bg-[#002B11] text-white p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
          <div className="space-y-1.5">
            <div className="text-xs font-bold uppercase tracking-widest text-[#34E0A1]">
              Ready to assemble your itinerary?
            </div>
            <h3 className="text-xl sm:text-2xl font-display font-extrabold">
              Build your {bundle.destinationName} Trip Bill &amp; Travel Budget
            </h3>
            <p className="text-xs sm:text-sm text-white/80 max-w-2xl">
              Organise accommodation, transport, activities, dining, and park fees in one Trip Bill, compare options, and submit one coordinated booking request.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onPlanTripHere(bundle.destinationName)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white font-display font-bold text-sm shrink-0 transition-colors cursor-pointer"
          >
            <CalendarCheck className="w-4 h-4" />
            <span>Open Trip Planner for {bundle.destinationName}</span>
          </button>
        </section>
      </div>
    </div>
  );
};
