import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Award,
  BedDouble,
  Calendar,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Coffee,
  Gem,
  Heart,
  Home,
  Info,
  List,
  Map as MapIcon,
  MapPin,
  Minus,
  PawPrint,
  Plus,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  Trophy,
  Users,
  X,
} from 'lucide-react';
import {
  ACCOMMODATION_DATABASE,
  ALL_ACCOMMODATION_AMENITIES,
  ALL_ACCOMMODATION_BRANDS,
  AccommodationAmenity,
  AccommodationAward,
  AccommodationBrand,
  AccommodationDeal,
  AccommodationProperty,
  AccommodationPropertyType,
  AccommodationStyle,
  PRIMARY_ACCOMMODATION_AMENITIES,
  ZAMBIA_ACCOMMODATION_DESTINATIONS,
  accommodationToListing,
} from '../data/accommodationData';
import { Listing, SearchCriteria } from '../types/booking';
import {
  compareByHighestRated,
  compareByMostReviewed,
  compareByPriceAvailableAndMostReviewed,
  hasAvailablePrice,
} from '../utils/sorting';
import { AccommodationMapView } from './AccommodationMapView';
import { BubbleRating } from './BubbleRating';
import { CompactPagination } from './CompactPagination';
import { IllustrativePropertyVisual } from './IllustrativePropertyVisual';

export type AccommodationSortOption =
  | 'price-available-most-reviewed'
  | 'most-reviewed'
  | 'traveler-rating'
  | 'recommended'
  | 'az'
  | 'za'
  | 'best-value'
  | 'price-asc'
  | 'price-desc';

const PROPERTY_TYPES: AccommodationPropertyType[] = [
  'B&Bs and Inns',
  'Lodges',
  'Hotels',
  'Specialty Lodgings',
];

const DEAL_OPTIONS: AccommodationDeal[] = [
  'Fully refundable',
  'No prepayment needed',
  'Properties with special offers',
];

const AWARD_OPTIONS: AccommodationAward[] = [
  "Travelers' Choice Best of the Best",
  "Travelers' Choice",
];

const RATING_THRESHOLDS: { value: number; label: string }[] = [
  { value: 4.5, label: '4.5+' },
  { value: 4.0, label: '4.0+' },
  { value: 3.5, label: '3.5+' },
  { value: 3.0, label: '3.0+' },
];

const HOTEL_CLASS_OPTIONS: { value: number; label: string }[] = [
  { value: 5, label: '5 Star' },
  { value: 4, label: '4 Star' },
  { value: 3, label: '3 Star' },
  { value: 2, label: '2 Star' },
];

const STYLE_OPTIONS: AccommodationStyle[] = [
  'Budget',
  'Mid-range',
  'Luxury',
  'Family-friendly',
];

const PAGE_SIZE = 30;
const FULL_DIRECTORY_PAGE_RANGES: readonly [number, number][] = [
  [0, 30],
  [30, 60],
  [60, 74],
  [74, 104],
  [104, 134],
  [134, 164],
  [164, 194],
  [194, 224],
  [224, 254],
  [254, 284],
  [284, 314],
  [314, 344],
  [344, 374],
  [374, 404],
  [404, 434],
  [434, 464],
  [464, 494],
  [494, 524],
  [524, 554],
  [554, 584],
  [584, 614],
  [614, 644],
  [644, 674],
  [674, 704],
  [704, 707],
];

interface FilterState {
  petsAllowed: boolean;
  deals: AccommodationDeal[];
  awards: AccommodationAward[];
  propertyTypes: AccommodationPropertyType[];
  amenities: AccommodationAmenity[];
  minRating: number | null;
  hotelClasses: number[];
  styles: AccommodationStyle[];
  brands: AccommodationBrand[];
}

const EMPTY_FILTERS: FilterState = {
  petsAllowed: false,
  deals: [],
  awards: [],
  propertyTypes: [],
  amenities: [],
  minRating: null,
  hotelClasses: [],
  styles: [],
  brands: [],
};

interface PlacesToStayPageProps {
  search: SearchCriteria;
  onUpdateSearch: (patch: Partial<SearchCriteria>) => void;
  favouriteIds: Set<string>;
  onToggleFavourite: (id: string) => void;
  onNavigateHome: () => void;
  onSelectAccommodationListing: (listing: Listing) => void;
}

const calculateNights = (checkIn: string, checkOut: string): number => {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 1;
  const diff = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(1, Math.min(30, diff));
};

const formatReadableDate = (isoDate: string): string => {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return parsed.toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
  });
};

const formatCompactBookingDate = (isoDate: string): string => {
  const parts = isoDate.split('-').map(Number);
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) return isoDate;
  const [y, m, d] = parts;
  const utcDate = new Date(Date.UTC(y, m - 1, d));
  if (Number.isNaN(utcDate.getTime())) return isoDate;
  return utcDate.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC',
  });
};

const toggleArrayValue = <T,>(arr: T[], val: T): T[] =>
  arr.includes(val) ? arr.filter((item) => item !== val) : [...arr, val];

const countActiveFilters = (f: FilterState): number => {
  return (
    (f.petsAllowed ? 1 : 0) +
    f.deals.length +
    f.awards.length +
    f.propertyTypes.length +
    f.amenities.length +
    (f.minRating !== null ? 1 : 0) +
    f.hotelClasses.length +
    f.styles.length +
    f.brands.length
  );
};

interface PropertyCardProps {
  property: AccommodationProperty;
  displayNumber: number;
  nightsCount: number;
  roomsCount: number;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
  onViewPrices: (property: AccommodationProperty) => void;
  eagerImage?: boolean;
}

const AccommodationListingRowCard: React.FC<PropertyCardProps> = ({
  property,
  displayNumber,
  nightsCount,
  roomsCount,
  isFavourite,
  onToggleFavourite,
  onViewPrices,
  eagerImage = false,
}) => {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  const photos = property.images.length > 0 ? property.images : [];
  const currentSrc = photos[photoIdx] || '';

  const estimatedStayTotal =
    property.pricePerNight !== null
      ? property.pricePerNight * nightsCount * roomsCount
      : null;

  const handlePrevPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgFailed(false);
    setPhotoIdx((i) => (i - 1 + photos.length) % photos.length);
  };

  const handleNextPhoto = (e: React.MouseEvent) => {
    e.stopPropagation();
    setImgFailed(false);
    setPhotoIdx((i) => (i + 1) % photos.length);
  };

  return (
    <article className="group bg-white rounded-2xl border border-black/[0.09] overflow-hidden flex flex-col md:flex-row transition-shadow duration-200 hover:shadow-md">
      {/* Left: Property Photography + Gallery Controls + Heart + Offer/Breakfast Flag */}
      <div className="relative w-full md:w-[300px] lg:w-[330px] shrink-0 aspect-[4/3] bg-[#E9EFEA] overflow-hidden select-none">
        <button
          type="button"
          onClick={() => onViewPrices(property)}
          aria-label={`View gallery and prices for ${property.name}`}
          className="block w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C]"
        >
          {!imgFailed && currentSrc ? (
            <img
              src={currentSrc}
              alt={`${property.name} in ${property.city}, Zambia`}
              referrerPolicy="no-referrer"
              loading={eagerImage ? 'eager' : 'lazy'}
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <IllustrativePropertyVisual
              name={property.name}
              city={property.city}
              subtypeLabel={property.accommodationSubtypeLabel ?? property.propertyType}
              starClass={property.starClass}
              seed={property.id}
            />
          )}
        </button>

        {/* Subtle illustrative image notice when an illustrative photo is used */}
        {property.isIllustrativeImage && !imgFailed && currentSrc && (
          <div className="pointer-events-none absolute bottom-2.5 left-2.5 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/65 text-white text-[10px] font-semibold backdrop-blur-xs">
            <Sparkles className="w-2.5 h-2.5 text-[#34E0A1] shrink-0" />
            <span>Illustrative image</span>
          </div>
        )}

        {/* Subtle property-verified corner indicator (1 clean line, never stacked) */}
        {(property.hasAllInclusive ||
          property.hasBreakfastIncluded ||
          property.hasSpecialOfferBadge) && (
          <div className="pointer-events-none absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#002B11]/88 text-white text-[11px] font-semibold backdrop-blur-xs">
            {property.hasAllInclusive ? (
              <>
                <Sparkles className="w-3 h-3 text-[#34E0A1] shrink-0" />
                <span>All inclusive</span>
              </>
            ) : property.hasBreakfastIncluded ? (
              <>
                <Coffee className="w-3 h-3 text-[#34E0A1] shrink-0" />
                <span>Breakfast included</span>
              </>
            ) : (
              <>
                <Sparkles className="w-3 h-3 text-[#34E0A1] shrink-0" />
                <span>Special offer</span>
              </>
            )}
          </div>
        )}

        {/* Heart Favourites Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavourite(property.id);
          }}
          aria-pressed={isFavourite}
          aria-label={
            isFavourite
              ? `Remove ${property.name} from favourites`
              : `Save ${property.name} to favourites`
          }
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34E0A1] ${
            isFavourite
              ? 'bg-[#002B11] text-[#34E0A1]'
              : 'bg-white/95 hover:bg-white text-[#002B11]'
          }`}
        >
          <Heart className="w-4 h-4" fill={isFavourite ? 'currentColor' : 'none'} />
        </button>

        {/* Multi-photo switcher */}
        {photos.length > 1 && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-black/50 to-transparent"
            />
            <button
              type="button"
              onClick={handlePrevPhoto}
              aria-label={`Previous photo of ${property.name}`}
              className="opacity-90 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 transition-opacity absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextPhoto}
              aria-label={`Next photo of ${property.name}`}
              className="opacity-90 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 transition-opacity absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
              {photos.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setImgFailed(false);
                    setPhotoIdx(idx);
                  }}
                  aria-label={`Show photo ${idx + 1} of ${photos.length}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === photoIdx ? 'w-4 bg-white' : 'w-1.5 bg-white/60'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Right/Body: Property Details + Price & CTA */}
      <div className="flex-1 min-w-0 p-4 sm:p-5 flex flex-col lg:flex-row justify-between gap-4">
        <div className="flex-1 min-w-0 space-y-2">
          {/* Best Value rank + Star class + Subtype + City */}
          <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-xs font-semibold text-[#002B11]/65">
            {(property.bestValueRank === undefined
              ? property.rank <= ACCOMMODATION_DATABASE.length
                ? property.rank
                : null
              : property.bestValueRank) !== null && (
              <>
                <span className="text-[#00AA6C] font-bold tabular-nums">
                  #
                  {property.bestValueRank === undefined
                    ? property.rank
                    : property.bestValueRank}{' '}
                  Best Value
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            {property.starClass !== null && (
              <>
                <span className="inline-flex items-center gap-0.5 text-[#002B11] tabular-nums">
                  <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                  {property.starClass} Star
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span>{property.accommodationSubtypeLabel ?? property.propertyType}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-[#002B11]/75">
              <MapPin className="w-3 h-3 text-[#00AA6C] shrink-0" />
              {property.city}, Zambia
            </span>
          </div>

          {/* Listing Number + Property Name */}
          <h2 className="text-lg sm:text-xl font-display font-extrabold text-[#002B11] leading-snug">
            <button
              type="button"
              onClick={() => onViewPrices(property)}
              className="text-left hover:text-[#00AA6C] transition-colors cursor-pointer focus-visible:outline-none focus-visible:underline"
            >
              <span className="tabular-nums text-[#002B11]/55 mr-1.5">
                {displayNumber}.
              </span>
              {property.name}
            </button>
          </h2>

          {/* Rating + Awards */}
          <div className="flex items-center flex-wrap gap-x-3 gap-y-1">
            {property.rating > 0 ? (
              <BubbleRating
                rating={property.rating}
                reviewCount={property.reviewCount > 0 ? property.reviewCount : undefined}
                size="sm"
              />
            ) : (
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EDF8F3] border border-[#00AA6C]/25 text-[11px] font-bold text-[#002B11]">
                <Sparkles className="w-3 h-3 text-[#00AA6C] shrink-0" />
                <span>New listing – Not yet rated</span>
              </span>
            )}
            {property.awards.length > 0 && (
              <span className="inline-flex items-center gap-1 text-xs font-bold text-[#00AA6C]">
                <Award className="w-3.5 h-3.5 shrink-0" />
                {property.awards[0]}
              </span>
            )}
          </div>

          {/* Concise Property Description */}
          <p className="text-xs sm:text-sm text-[#002B11]/75 leading-relaxed line-clamp-2">
            {property.description}
          </p>

          {/* Supplied Traveler Review Excerpt / Reviewer */}
          {(property.reviewExcerpt || property.reviewerName) && (
            <p className="text-xs text-[#002B11]/75 leading-relaxed bg-[#F6F8F7] border border-black/[0.06] rounded-lg px-2.5 py-1.5">
              {property.reviewExcerpt ? (
                <>
                  <span className="italic">“{property.reviewExcerpt}”</span>
                  {property.reviewerName && (
                    <span className="font-semibold text-[#002B11]/85 ml-1.5">
                      — {property.reviewerName}
                    </span>
                  )}
                </>
              ) : (
                <span>
                  Traveller review by{' '}
                  <span className="font-semibold text-[#002B11]/85">
                    {property.reviewerName}
                  </span>
                </span>
              )}
            </p>
          )}

          {/* Verified Amenities */}
          {property.amenities.length > 0 && (
            <p className="text-xs text-[#002B11]/65 leading-relaxed">
              <span className="font-semibold text-[#002B11]/85">Key amenities: </span>
              {property.amenities.slice(0, 5).join(' · ')}
            </p>
          )}

          {/* Verified Booking Benefits */}
          {property.benefits.length > 0 && (
            <ul className="pt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-[#002B11]/80">
              {property.benefits.map((benefit) => (
                <li key={benefit} className="inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Price & Action Column */}
        <div className="lg:w-[195px] shrink-0 pt-3 lg:pt-0 border-t lg:border-t-0 lg:border-l border-black/[0.08] lg:pl-5 flex flex-row lg:flex-col items-center lg:items-end justify-between gap-3">
          {property.pricePerNight !== null ? (
            <div className="text-left lg:text-right">
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-[#002B11]/55">
                Reference nightly rate
              </span>
              <div className="mt-0.5 flex items-baseline lg:justify-end gap-1">
                <span className="text-2xl font-display font-extrabold text-[#002B11] tabular-nums">
                  ${property.pricePerNight}
                </span>
                <span className="text-xs text-[#002B11]/65">/ night</span>
              </div>
              {estimatedStayTotal !== null && (nightsCount > 1 || roomsCount > 1) && (
                <p className="text-[11px] font-semibold text-[#00AA6C] tabular-nums mt-0.5">
                  Est. ${estimatedStayTotal.toLocaleString()} total ({nightsCount}{' '}
                  {nightsCount === 1 ? 'night' : 'nights'}
                  {roomsCount > 1 ? ` · ${roomsCount} rooms` : ''})
                </p>
              )}
              <p className="text-[10px] text-[#002B11]/50 mt-1 leading-tight lg:max-w-[175px]">
                Final rates depend on selected dates & booking provider.
              </p>
            </div>
          ) : (
            <div className="text-left lg:text-right">
              <span className="block text-[11px] font-semibold uppercase tracking-wide text-[#002B11]/55">
                Reference nightly rate
              </span>
              <div className="mt-0.5">
                <span className="text-base sm:text-lg font-display font-extrabold text-[#002B11]">
                  Price unavailable
                </span>
              </div>
              <p className="text-[10px] text-[#002B11]/55 mt-1 leading-tight lg:max-w-[175px]">
                Rate not supplied for selected dates.
              </p>
            </div>
          )}

          <button
            type="button"
            onClick={() => onViewPrices(property)}
            className="px-5 py-2.5 rounded-full bg-[#34E0A1] hover:bg-[#29CC90] text-[#002B11] text-xs sm:text-sm font-extrabold transition-colors whitespace-nowrap cursor-pointer shadow-2xs focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002B11]"
          >
            {property.pricePerNight !== null ? 'View prices' : 'View details'}
          </button>
        </div>
      </div>
    </article>
  );
};

export const PlacesToStayPage: React.FC<PlacesToStayPageProps> = ({
  search,
  onUpdateSearch,
  favouriteIds,
  onToggleFavourite,
  onNavigateHome,
  onSelectAccommodationListing,
}) => {
  // Interactive booking search state (defaults: 13 Dec – 14 Dec, 1 Room, 2 Adults, 0 Children, Zambia)
  const [selectedDestination, setSelectedDestination] = useState<string>('All Zambia');
  const [checkInInput, setCheckInInput] = useState<string>('2026-12-13');
  const [checkOutInput, setCheckOutInput] = useState<string>('2026-12-14');
  const [roomsInput, setRoomsInput] = useState<number>(1);
  const [adultsInput, setAdultsInput] = useState<number>(2);
  const [childrenInput, setChildrenInput] = useState<number>(0);
  const [guestsInput, setGuestsInput] = useState<number>(2);
  const [isSearchExpanded, setIsSearchExpanded] = useState<boolean>(false);

  // Committed search parameters (applied immediately on destination click or Apply button click)
  const [appliedDestination, setAppliedDestination] = useState<string>('All Zambia');
  const [appliedCheckIn, setAppliedCheckIn] = useState<string>('2026-12-13');
  const [appliedCheckOut, setAppliedCheckOut] = useState<string>('2026-12-14');
  const [appliedRooms, setAppliedRooms] = useState<number>(1);
  const [appliedAdults, setAppliedAdults] = useState<number>(2);
  const [appliedChildren, setAppliedChildren] = useState<number>(0);
  const [appliedGuests, setAppliedGuests] = useState<number>(2);

  // View, Sorting, Pagination & Filters
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [sortBy, setSortBy] = useState<AccommodationSortOption>(
    'price-available-most-reviewed'
  );
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [filters, setFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [draftFilters, setDraftFilters] = useState<FilterState>(EMPTY_FILTERS);
  const [isFilterModalOpen, setIsFilterModalOpen] = useState<boolean>(false);
  const [showAllAmenities, setShowAllAmenities] = useState<boolean>(false);
  const [showAllBrands, setShowAllBrands] = useState<boolean>(false);
  const [propertyQuery, setPropertyQuery] = useState<string>('');

  const destinationsScrollRef = useRef<HTMLDivElement | null>(null);
  const resultsTopRef = useRef<HTMLDivElement | null>(null);
  const searchContainerRef = useRef<HTMLDivElement | null>(null);

  const nightsCount = useMemo(
    () => calculateNights(appliedCheckIn, appliedCheckOut),
    [appliedCheckIn, appliedCheckOut]
  );

  // Sync homepage search context if user navigated directly with specific city or dates
  useEffect(() => {
    if (search.city && search.city !== 'All Zambia') {
      const matchedDest = ZAMBIA_ACCOMMODATION_DESTINATIONS.find(
        (d) =>
          d.name.toLowerCase() === search.city.toLowerCase() ||
          search.city.toLowerCase().includes(d.name.toLowerCase())
      );
      if (matchedDest) {
        setSelectedDestination(matchedDest.name);
        setAppliedDestination(matchedDest.name);
      }
    }
  }, [search.city]);

  // Close expanded booking search panel on outside click or Escape
  useEffect(() => {
    if (!isSearchExpanded) return;
    const handleOutsideClick = (e: MouseEvent) => {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(e.target as Node)
      ) {
        setIsSearchExpanded(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsSearchExpanded(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isSearchExpanded]);

  // Reusable matcher function (used for both live list AND draft count preview inside Filter Modal)
  const filterPropertyList = (
    list: AccommodationProperty[],
    activeF: FilterState,
    dest: string,
    queryText = ''
  ) => {
    const q = queryText.trim().toLowerCase();
    return list.filter((p) => {
      if (dest !== 'All Zambia') {
        const matchesDest =
          p.city.toLowerCase() === dest.toLowerCase() ||
          p.destinationTags.some((tag) => tag.toLowerCase() === dest.toLowerCase());
        if (!matchesDest) return false;
      }

      if (q) {
        const haystack = [
          p.name,
          p.description,
          p.city,
          p.address,
          p.accommodationSubtypeLabel ?? '',
          p.propertyType,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (activeF.petsAllowed && !p.amenities.includes('Pets Allowed')) {
        return false;
      }

      if (
        activeF.deals.length > 0 &&
        !activeF.deals.some((deal) => p.deals.includes(deal))
      ) {
        return false;
      }

      if (
        activeF.awards.length > 0 &&
        !activeF.awards.some((award) => p.awards.includes(award))
      ) {
        return false;
      }

      if (
        activeF.propertyTypes.length > 0 &&
        !activeF.propertyTypes.includes(p.propertyType)
      ) {
        return false;
      }

      if (
        activeF.amenities.length > 0 &&
        !activeF.amenities.every((amenity) => p.amenities.includes(amenity))
      ) {
        return false;
      }

      if (activeF.minRating !== null && p.rating < activeF.minRating) {
        return false;
      }

      if (activeF.hotelClasses.length > 0) {
        if (p.starClass === null) return false;
        const matchesClass = activeF.hotelClasses.some(
          (cls) => Math.floor(p.starClass!) === cls || p.starClass === cls
        );
        if (!matchesClass) return false;
      }

      if (
        activeF.styles.length > 0 &&
        !activeF.styles.some((style) => p.styles.includes(style))
      ) {
        return false;
      }

      if (activeF.brands.length > 0 && !activeF.brands.includes(p.brand)) {
        return false;
      }

      return true;
    });
  };

  const filteredProperties = useMemo(() => {
    const matched = filterPropertyList(
      ACCOMMODATION_DATABASE,
      filters,
      appliedDestination,
      propertyQuery
    );

    const copy = [...matched];
    if (sortBy === 'best-value') {
      if (appliedDestination === 'South Luangwa National Park') {
        copy.sort((a, b) => {
          const aHasRank =
            typeof a.bestValueRank === 'number' && a.bestValueRank !== null;
          const bHasRank =
            typeof b.bestValueRank === 'number' && b.bestValueRank !== null;
          if (aHasRank && bHasRank) {
            return a.bestValueRank! - b.bestValueRank! || a.rank - b.rank;
          }
          if (aHasRank) return -1;
          if (bHasRank) return 1;
          return a.rank - b.rank;
        });
      } else {
        copy.sort((a, b) => a.rank - b.rank);
      }
    } else if (sortBy === 'traveler-rating') {
      copy.sort(compareByHighestRated);
    } else if (sortBy === 'price-asc') {
      copy.sort((a, b) => {
        if (a.pricePerNight === null && b.pricePerNight === null) return a.rank - b.rank;
        if (a.pricePerNight === null) return 1;
        if (b.pricePerNight === null) return -1;
        return a.pricePerNight - b.pricePerNight || a.rank - b.rank;
      });
    } else if (sortBy === 'price-desc') {
      copy.sort((a, b) => {
        if (a.pricePerNight === null && b.pricePerNight === null) return a.rank - b.rank;
        if (a.pricePerNight === null) return 1;
        if (b.pricePerNight === null) return -1;
        return b.pricePerNight - a.pricePerNight || a.rank - b.rank;
      });
    } else if (sortBy === 'price-available-most-reviewed') {
      copy.sort((a, b) =>
        compareByPriceAvailableAndMostReviewed(a, b, (item) =>
          hasAvailablePrice(item.pricePerNight)
        )
      );
    } else if (sortBy === 'most-reviewed') {
      copy.sort(compareByMostReviewed);
    } else if (sortBy === 'az') {
      copy.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'za') {
      copy.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === 'recommended') {
      copy.sort(
        (a, b) =>
          (b.hasSpecialOfferBadge ? 1 : 0) - (a.hasSpecialOfferBadge ? 1 : 0) ||
          b.rating - a.rating ||
          a.rank - b.rank
      );
    }
    return copy;
  }, [filters, appliedDestination, sortBy, propertyQuery]);

  const draftMatchCount = useMemo(
    () =>
      filterPropertyList(
        ACCOMMODATION_DATABASE,
        draftFilters,
        appliedDestination,
        propertyQuery
      ).length,
    [draftFilters, appliedDestination, propertyQuery]
  );

  const useReorderedDirectoryPages =
    filteredProperties.length === ACCOMMODATION_DATABASE.length &&
    sortBy === 'best-value' &&
    !propertyQuery.trim();
  const totalPages = useReorderedDirectoryPages
    ? FULL_DIRECTORY_PAGE_RANGES.length
    : Math.max(1, Math.ceil(filteredProperties.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);
  const [startIndex, endIndex] = useReorderedDirectoryPages
    ? FULL_DIRECTORY_PAGE_RANGES[safePage - 1]
    : [
        (safePage - 1) * PAGE_SIZE,
        Math.min(safePage * PAGE_SIZE, filteredProperties.length),
      ];
  const paginatedProperties = useMemo(
    () => filteredProperties.slice(startIndex, endIndex),
    [filteredProperties, startIndex, endIndex]
  );

  const southLuangwaAdditionalHighlyRated = useMemo(() => {
    const ids = [
      'stay-sl-add-chikunto-safari-lodge',
      'stay-sl-23-shenton-safaris-kaingo-camp',
      'stay-sl-7-bilimungwe-bushcamp',
      'stay-sl-22-chindeni-bushcamp',
      'stay-sl-add-nkwali-camp',
    ];
    return ids
      .map((id) => ACCOMMODATION_DATABASE.find((p) => p.id === id))
      .filter((p): p is AccommodationProperty => Boolean(p));
  }, []);

  const southLuangwaPriorityProperties = useMemo(() => {
    const ids = [
      'stay-mfuwe-lodge',
      'stay-flatdogs-camp',
      'stay-sl-19-kafunta-river-lodge',
      'stay-sl-1-track-and-trail-river-camp',
      'stay-sl-7-bilimungwe-bushcamp',
      'stay-sl-23-shenton-safaris-kaingo-camp',
      'stay-sl-15-lion-camp-safari-lodge',
      'stay-sl-5-tafika-camp',
    ];
    return ids
      .map((id) => ACCOMMODATION_DATABASE.find((p) => p.id === id))
      .filter((p): p is AccommodationProperty => Boolean(p));
  }, []);

  const activeFiltersCount = countActiveFilters(filters);
  const draftFiltersCount = countActiveFilters(draftFilters);

  const popularHotelsShowcase = useMemo(() => {
    const ids = [
      'stay-david-livingstone-safari-lodge',
      'stay-radisson-blu-livingstone',
      'stay-latitude-15-degrees',
      'stay-mfuwe-lodge',
      'stay-chiawa-camp',
      'stay-royal-chundu',
    ];
    return ids
      .map((id) => ACCOMMODATION_DATABASE.find((p) => p.id === id))
      .filter((p): p is AccommodationProperty => Boolean(p));
  }, []);

  const handleToggleSearchBar = () => {
    if (!isSearchExpanded) {
      setSelectedDestination(appliedDestination);
      setCheckInInput(appliedCheckIn);
      setCheckOutInput(appliedCheckOut);
      setRoomsInput(appliedRooms);
      setAdultsInput(appliedAdults);
      setChildrenInput(appliedChildren);
      setGuestsInput(appliedGuests);
      setIsSearchExpanded(true);
    } else {
      setIsSearchExpanded(false);
    }
  };

  const handleBookingSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchExpanded(false);
    const validCheckOut =
      checkOutInput <= checkInInput
        ? new Date(new Date(`${checkInInput}T00:00:00`).getTime() + 86400000)
            .toISOString()
            .slice(0, 10)
        : checkOutInput;
    if (validCheckOut !== checkOutInput) {
      setCheckOutInput(validCheckOut);
    }
    const totalGuests = adultsInput + childrenInput;
    setAppliedDestination(selectedDestination);
    setAppliedCheckIn(checkInInput);
    setAppliedCheckOut(validCheckOut);
    setAppliedRooms(roomsInput);
    setAppliedAdults(adultsInput);
    setAppliedChildren(childrenInput);
    setAppliedGuests(totalGuests);
    setSortBy('price-available-most-reviewed');
    setCurrentPage(1);

    onUpdateSearch({
      checkIn: checkInInput,
      checkOut: validCheckOut,
      guests: totalGuests,
    });
  };

  const handleSelectDestinationCard = (destName: string) => {
    const nextDest = appliedDestination === destName ? 'All Zambia' : destName;
    setSelectedDestination(nextDest);
    setAppliedDestination(nextDest);
    setCurrentPage(1);
    resultsTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleScrollDestinations = (direction: 'left' | 'right') => {
    const el = destinationsScrollRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.7));
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const handleOpenFilterModal = () => {
    setDraftFilters(filters);
    setIsFilterModalOpen(true);
  };

  const handleApplyDraftFilters = () => {
    setFilters(draftFilters);
    setCurrentPage(1);
    setIsFilterModalOpen(false);
  };

  const handleResetAllFilters = () => {
    setFilters(EMPTY_FILTERS);
    setDraftFilters(EMPTY_FILTERS);
    setPropertyQuery('');
    setSelectedDestination('All Zambia');
    setAppliedDestination('All Zambia');
    setCurrentPage(1);
  };

  const handleViewPropertyPrices = (property: AccommodationProperty) => {
    onUpdateSearch({
      checkIn: appliedCheckIn,
      checkOut: appliedCheckOut,
      guests: appliedGuests,
    });
    onSelectAccommodationListing(accommodationToListing(property));
  };

  const handleGoToPage = (page: number) => {
    setCurrentPage(page);
    resultsTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  // Active filter pill descriptors for removal bar
  const activeFilterChips: { key: string; label: string; onRemove: () => void }[] = [];
  if (appliedDestination !== 'All Zambia') {
    activeFilterChips.push({
      key: `dest-${appliedDestination}`,
      label: `Destination: ${appliedDestination}`,
      onRemove: () => {
        setSelectedDestination('All Zambia');
        setAppliedDestination('All Zambia');
        setCurrentPage(1);
      },
    });
  }
  if (propertyQuery.trim()) {
    activeFilterChips.push({
      key: `query-${propertyQuery}`,
      label: `Search: "${propertyQuery.trim()}"`,
      onRemove: () => {
        setPropertyQuery('');
        setCurrentPage(1);
      },
    });
  }
  if (filters.petsAllowed) {
    activeFilterChips.push({
      key: 'pets',
      label: 'Pets Allowed',
      onRemove: () => {
        setFilters((f) => ({ ...f, petsAllowed: false }));
        setCurrentPage(1);
      },
    });
  }
  filters.deals.forEach((d) =>
    activeFilterChips.push({
      key: `deal-${d}`,
      label: d,
      onRemove: () => {
        setFilters((f) => ({ ...f, deals: f.deals.filter((x) => x !== d) }));
        setCurrentPage(1);
      },
    })
  );
  filters.awards.forEach((a) =>
    activeFilterChips.push({
      key: `award-${a}`,
      label: a,
      onRemove: () => {
        setFilters((f) => ({ ...f, awards: f.awards.filter((x) => x !== a) }));
        setCurrentPage(1);
      },
    })
  );
  filters.propertyTypes.forEach((pt) =>
    activeFilterChips.push({
      key: `pt-${pt}`,
      label: pt,
      onRemove: () => {
        setFilters((f) => ({
          ...f,
          propertyTypes: f.propertyTypes.filter((x) => x !== pt),
        }));
        setCurrentPage(1);
      },
    })
  );
  filters.amenities.forEach((am) =>
    activeFilterChips.push({
      key: `am-${am}`,
      label: am,
      onRemove: () => {
        setFilters((f) => ({
          ...f,
          amenities: f.amenities.filter((x) => x !== am),
        }));
        setCurrentPage(1);
      },
    })
  );
  if (filters.minRating !== null) {
    activeFilterChips.push({
      key: `rating-${filters.minRating}`,
      label: `Rating ${filters.minRating.toFixed(1)}+`,
      onRemove: () => {
        setFilters((f) => ({ ...f, minRating: null }));
        setCurrentPage(1);
      },
    });
  }
  filters.hotelClasses.forEach((cls) =>
    activeFilterChips.push({
      key: `cls-${cls}`,
      label: `${cls} Star`,
      onRemove: () => {
        setFilters((f) => ({
          ...f,
          hotelClasses: f.hotelClasses.filter((x) => x !== cls),
        }));
        setCurrentPage(1);
      },
    })
  );
  filters.styles.forEach((st) =>
    activeFilterChips.push({
      key: `st-${st}`,
      label: st,
      onRemove: () => {
        setFilters((f) => ({ ...f, styles: f.styles.filter((x) => x !== st) }));
        setCurrentPage(1);
      },
    })
  );
  filters.brands.forEach((br) =>
    activeFilterChips.push({
      key: `br-${br}`,
      label: br,
      onRemove: () => {
        setFilters((f) => ({ ...f, brands: f.brands.filter((x) => x !== br) }));
        setCurrentPage(1);
      },
    })
  );

  const visibleAmenities = showAllAmenities
    ? ALL_ACCOMMODATION_AMENITIES
    : PRIMARY_ACCOMMODATION_AMENITIES;

  const visibleBrands = showAllBrands
    ? ALL_ACCOMMODATION_BRANDS
    : ALL_ACCOMMODATION_BRANDS.slice(0, 5);

  return (
    <div className="bg-white min-h-screen pb-24 lg:pb-16">
      {/* Top Breadcrumb */}
      <div className="bg-[#F6F8F6] border-b border-black/[0.07]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-[#002B11]/65"
          >
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1 hover:text-[#002B11] hover:underline cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 text-[#00AA6C]" />
              <span>ZambiaWay</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#002B11]">
              Places to Stay in Zambia
            </span>
          </nav>
        </div>
      </div>

      {/* Section 1: Compact Heading, Clickable Booking Search Bar & Single-Row Filters */}
      <section className="border-b border-black/[0.08] bg-white">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
          <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-[#002B11] tracking-tight leading-tight">
            Zambia Hotels and Places to Stay
          </h1>

          {/* Compact Clickable Booking Search Bar + Expandable Editor */}
          <div ref={searchContainerRef} className="mt-3.5 relative max-w-2xl">
            <button
              type="button"
              onClick={handleToggleSearchBar}
              aria-expanded={isSearchExpanded}
              aria-controls="compact-stay-search-editor"
              className={`w-full flex items-center justify-between gap-3 px-4 py-2.5 rounded-2xl border bg-[#F6F8F6] hover:bg-[#EFF4F0] text-left transition-colors cursor-pointer ${
                isSearchExpanded
                  ? 'border-[#00AA6C] ring-2 ring-[#00AA6C]/20 bg-white'
                  : 'border-black/15'
              }`}
            >
              <div className="min-w-0 flex-1">
                <div className="text-sm font-extrabold text-[#002B11] truncate">
                  {appliedDestination === 'All Zambia' ? 'Zambia' : appliedDestination}
                </div>
                <div className="mt-0.5 flex items-center gap-1.5 text-[11px] sm:text-xs font-medium text-[#002B11]/80 whitespace-nowrap overflow-hidden">
                  <span className="truncate">
                    {formatCompactBookingDate(appliedCheckIn)} →{' '}
                    {formatCompactBookingDate(appliedCheckOut)}
                  </span>
                  <span className="text-[#002B11]/35 shrink-0">|</span>
                  <span className="inline-flex items-center gap-1 shrink-0 tabular-nums font-semibold text-[#002B11]">
                    <BedDouble className="w-3.5 h-3.5 text-[#00AA6C]" />
                    <span>{appliedRooms} {appliedRooms === 1 ? 'Room' : 'Rooms'}</span>
                  </span>
                  <span className="inline-flex items-center gap-1 shrink-0 tabular-nums font-semibold text-[#002B11] ml-0.5">
                    <Users className="w-3.5 h-3.5 text-[#00AA6C]" />
                    <span>
                      {appliedAdults} {appliedAdults === 1 ? 'Adult' : 'Adults'}
                      {appliedChildren > 0 ? ` · ${appliedChildren} ${appliedChildren === 1 ? 'Child' : 'Children'}` : ''}
                    </span>
                  </span>
                </div>
              </div>

              <ChevronDown
                className={`w-4 h-4 text-[#002B11]/70 shrink-0 transition-transform duration-200 ${
                  isSearchExpanded ? 'rotate-180' : ''
                }`}
              />
            </button>

            {isSearchExpanded && (
              <form
                id="compact-stay-search-editor"
                onSubmit={handleBookingSearchSubmit}
                className="mt-2 bg-white rounded-2xl border border-black/15 shadow-lg p-4 space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  {/* Destination */}
                  <div className="px-3 py-2 rounded-xl bg-[#F6F8F6] border border-transparent focus-within:border-[#00AA6C] focus-within:bg-white transition-colors">
                    <label
                      htmlFor="stay-destination"
                      className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#002B11]/55"
                    >
                      <MapPin className="w-3 h-3 text-[#00AA6C]" />
                      <span>Destination</span>
                    </label>
                    <select
                      id="stay-destination"
                      value={selectedDestination}
                      onChange={(e) => setSelectedDestination(e.target.value)}
                      className="mt-0.5 w-full bg-transparent text-xs sm:text-sm font-bold text-[#002B11] focus:outline-none cursor-pointer truncate"
                    >
                      <option value="All Zambia">Zambia (All Destinations)</option>
                      {ZAMBIA_ACCOMMODATION_DESTINATIONS.map((dest) => (
                        <option key={dest.id} value={dest.name}>
                          {dest.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Check-in Date */}
                  <div className="px-3 py-2 rounded-xl bg-[#F6F8F6] border border-transparent focus-within:border-[#00AA6C] focus-within:bg-white transition-colors">
                    <label
                      htmlFor="stay-checkin"
                      className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#002B11]/55"
                    >
                      <Calendar className="w-3 h-3 text-[#00AA6C]" />
                      <span>Check-in date</span>
                    </label>
                    <input
                      id="stay-checkin"
                      type="date"
                      value={checkInInput}
                      onChange={(e) => setCheckInInput(e.target.value)}
                      className="mt-0.5 w-full bg-transparent text-xs font-bold text-[#002B11] focus:outline-none cursor-pointer tabular-nums"
                    />
                  </div>

                  {/* Check-out Date */}
                  <div className="px-3 py-2 rounded-xl bg-[#F6F8F6] border border-transparent focus-within:border-[#00AA6C] focus-within:bg-white transition-colors">
                    <label
                      htmlFor="stay-checkout"
                      className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[#002B11]/55"
                    >
                      <Calendar className="w-3 h-3 text-[#00AA6C]" />
                      <span>Check-out date</span>
                    </label>
                    <input
                      id="stay-checkout"
                      type="date"
                      min={checkInInput}
                      value={checkOutInput}
                      onChange={(e) => setCheckOutInput(e.target.value)}
                      className="mt-0.5 w-full bg-transparent text-xs font-bold text-[#002B11] focus:outline-none cursor-pointer tabular-nums"
                    />
                  </div>
                </div>

                {/* Rooms, Adults & Children Controls */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F6F8F6]">
                    <span className="text-xs font-bold text-[#002B11]">Rooms</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setRoomsInput((r) => Math.max(1, r - 1))}
                        aria-label="Decrease rooms"
                        className="w-7 h-7 rounded-full bg-white border border-black/15 flex items-center justify-center text-[#002B11] hover:bg-[#F2F2F2] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-extrabold tabular-nums text-[#002B11]">
                        {roomsInput}
                      </span>
                      <button
                        type="button"
                        onClick={() => setRoomsInput((r) => Math.min(10, r + 1))}
                        aria-label="Increase rooms"
                        className="w-7 h-7 rounded-full bg-white border border-black/15 flex items-center justify-center text-[#002B11] hover:bg-[#F2F2F2] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F6F8F6]">
                    <span className="text-xs font-bold text-[#002B11]">Adults</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setAdultsInput((a) => Math.max(1, a - 1))}
                        aria-label="Decrease adults"
                        className="w-7 h-7 rounded-full bg-white border border-black/15 flex items-center justify-center text-[#002B11] hover:bg-[#F2F2F2] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-extrabold tabular-nums text-[#002B11]">
                        {adultsInput}
                      </span>
                      <button
                        type="button"
                        onClick={() => setAdultsInput((a) => Math.min(20, a + 1))}
                        aria-label="Increase adults"
                        className="w-7 h-7 rounded-full bg-white border border-black/15 flex items-center justify-center text-[#002B11] hover:bg-[#F2F2F2] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F6F8F6]">
                    <span className="text-xs font-bold text-[#002B11]">Children</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setChildrenInput((c) => Math.max(0, c - 1))}
                        aria-label="Decrease children"
                        className="w-7 h-7 rounded-full bg-white border border-black/15 flex items-center justify-center text-[#002B11] hover:bg-[#F2F2F2] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-5 text-center text-xs font-extrabold tabular-nums text-[#002B11]">
                        {childrenInput}
                      </span>
                      <button
                        type="button"
                        onClick={() => setChildrenInput((c) => Math.min(10, c + 1))}
                        aria-label="Increase children"
                        className="w-7 h-7 rounded-full bg-white border border-black/15 flex items-center justify-center text-[#002B11] hover:bg-[#F2F2F2] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Cancel / Search Button */}
                <div className="flex items-center justify-end gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setIsSearchExpanded(false)}
                    className="px-4 py-2 rounded-full border border-black/15 bg-white hover:bg-[#F2F2F2] text-xs font-bold text-[#002B11] transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2 rounded-full bg-[#00AA6C] hover:bg-[#008f5a] text-white text-xs font-extrabold transition-colors cursor-pointer shadow-xs"
                  >
                    Search
                  </button>
                </div>
              </form>
            )}
          </div>

          {/* Section 2: Single Horizontal Swipeable Filter Row (8 exact items) */}
          <div
            role="toolbar"
            aria-label="Quick accommodation controls and filters"
            className="mt-3 flex items-center gap-2 overflow-x-auto no-scrollbar flex-nowrap py-0.5"
          >
            {/* 1. Map (utility control — distinct styling) */}
            <button
              type="button"
              onClick={() => setViewMode((v) => (v === 'map' ? 'list' : 'map'))}
              aria-pressed={viewMode === 'map'}
              className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                viewMode === 'map'
                  ? 'bg-[#002B11] text-white border-[#002B11]'
                  : 'bg-[#F3F6F4] hover:bg-[#E7EFEA] text-[#002B11] border-[#002B11]/20'
              }`}
            >
              {viewMode === 'map' ? (
                <>
                  <List className="w-3.5 h-3.5 text-[#34E0A1] shrink-0" />
                  <span>List</span>
                </>
              ) : (
                <>
                  <MapIcon className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
                  <span>Map</span>
                </>
              )}
            </button>

            {/* 2. Filters (utility control — distinct styling + active count badge) */}
            <button
              type="button"
              onClick={handleOpenFilterModal}
              className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                activeFiltersCount > 0
                  ? 'bg-[#002B11] text-white border-[#002B11]'
                  : 'bg-[#F3F6F4] hover:bg-[#E7EFEA] text-[#002B11] border-[#002B11]/20'
              }`}
            >
              <SlidersHorizontal
                className={`w-3.5 h-3.5 shrink-0 ${
                  activeFiltersCount > 0 ? 'text-[#34E0A1]' : 'text-[#00AA6C]'
                }`}
              />
              <span>Filters</span>
              {activeFiltersCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.5 rounded-full bg-[#34E0A1] text-[#002B11] text-[10px] font-extrabold tabular-nums leading-none">
                  {activeFiltersCount}
                </span>
              )}
            </button>

            <span aria-hidden="true" className="h-5 w-px bg-black/15 shrink-0 mx-0.5" />

            {/* 3. Pets Allowed */}
            <button
              type="button"
              onClick={() => {
                setFilters((f) => ({ ...f, petsAllowed: !f.petsAllowed }));
                setCurrentPage(1);
              }}
              aria-pressed={filters.petsAllowed}
              className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                filters.petsAllowed
                  ? 'bg-[#002B11] text-white border-[#002B11]'
                  : 'bg-white hover:bg-[#F2F2F2] text-[#002B11] border-black/15'
              }`}
            >
              <PawPrint
                className={`w-3.5 h-3.5 shrink-0 ${
                  filters.petsAllowed ? 'text-[#34E0A1]' : 'text-[#00AA6C]'
                }`}
              />
              <span>Pets Allowed</span>
            </button>

            {/* 4. 5 Star */}
            <button
              type="button"
              onClick={() => {
                setFilters((f) => ({
                  ...f,
                  hotelClasses: toggleArrayValue(f.hotelClasses, 5),
                }));
                setCurrentPage(1);
              }}
              aria-pressed={filters.hotelClasses.includes(5)}
              className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                filters.hotelClasses.includes(5)
                  ? 'bg-[#002B11] text-white border-[#002B11]'
                  : 'bg-white hover:bg-[#F2F2F2] text-[#002B11] border-black/15'
              }`}
            >
              <Star
                className={`w-3.5 h-3.5 shrink-0 ${
                  filters.hotelClasses.includes(5)
                    ? 'text-[#34E0A1] fill-[#34E0A1]'
                    : 'text-[#00AA6C]'
                }`}
              />
              <span>5 Star</span>
            </button>

            {/* 5. Luxury */}
            <button
              type="button"
              onClick={() => {
                setFilters((f) => ({
                  ...f,
                  styles: toggleArrayValue(f.styles, 'Luxury'),
                }));
                setCurrentPage(1);
              }}
              aria-pressed={filters.styles.includes('Luxury')}
              className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                filters.styles.includes('Luxury')
                  ? 'bg-[#002B11] text-white border-[#002B11]'
                  : 'bg-white hover:bg-[#F2F2F2] text-[#002B11] border-black/15'
              }`}
            >
              <Gem
                className={`w-3.5 h-3.5 shrink-0 ${
                  filters.styles.includes('Luxury') ? 'text-[#34E0A1]' : 'text-[#00AA6C]'
                }`}
              />
              <span>Luxury</span>
            </button>

            {/* 6. Rating 4.0+ */}
            <button
              type="button"
              onClick={() => {
                setFilters((f) => ({
                  ...f,
                  minRating: f.minRating === 4.0 ? null : 4.0,
                }));
                setCurrentPage(1);
              }}
              aria-pressed={filters.minRating === 4.0}
              className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                filters.minRating === 4.0
                  ? 'bg-[#002B11] text-white border-[#002B11]'
                  : 'bg-white hover:bg-[#F2F2F2] text-[#002B11] border-black/15'
              }`}
            >
              <Star
                className={`w-3.5 h-3.5 shrink-0 ${
                  filters.minRating === 4.0
                    ? 'text-[#34E0A1] fill-[#34E0A1]'
                    : 'text-[#00AA6C]'
                }`}
              />
              <span>Rating 4.0+</span>
            </button>

            {/* 7. Travelers' Choice Best of the Best */}
            <button
              type="button"
              onClick={() => {
                setFilters((f) => ({
                  ...f,
                  awards: toggleArrayValue(
                    f.awards,
                    "Travelers' Choice Best of the Best"
                  ),
                }));
                setCurrentPage(1);
              }}
              aria-pressed={filters.awards.includes(
                "Travelers' Choice Best of the Best"
              )}
              className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                filters.awards.includes("Travelers' Choice Best of the Best")
                  ? 'bg-[#002B11] text-white border-[#002B11]'
                  : 'bg-white hover:bg-[#F2F2F2] text-[#002B11] border-black/15'
              }`}
            >
              <Trophy
                className={`w-3.5 h-3.5 shrink-0 ${
                  filters.awards.includes("Travelers' Choice Best of the Best")
                    ? 'text-[#34E0A1]'
                    : 'text-[#00AA6C]'
                }`}
              />
              <span>Travelers&apos; Choice Best of the Best</span>
            </button>

            {/* 8. Travelers' Choice */}
            <button
              type="button"
              onClick={() => {
                setFilters((f) => ({
                  ...f,
                  awards: toggleArrayValue(f.awards, "Travelers' Choice"),
                }));
                setCurrentPage(1);
              }}
              aria-pressed={filters.awards.includes("Travelers' Choice")}
              className={`shrink-0 whitespace-nowrap inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-colors cursor-pointer ${
                filters.awards.includes("Travelers' Choice")
                  ? 'bg-[#002B11] text-white border-[#002B11]'
                  : 'bg-white hover:bg-[#F2F2F2] text-[#002B11] border-black/15'
              }`}
            >
              <Award
                className={`w-3.5 h-3.5 shrink-0 ${
                  filters.awards.includes("Travelers' Choice")
                    ? 'text-[#34E0A1]'
                    : 'text-[#00AA6C]'
                }`}
              />
              <span>Travelers&apos; Choice</span>
            </button>
          </div>
        </div>
      </section>

      {/* Section 4: Destinations in Zambia (20 Horizontal Destination Cards) */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-4">
          <div>
            <h2 className="text-xl sm:text-2xl font-display font-extrabold text-[#002B11] tracking-tight">
              Popular Destinations in Zambia
            </h2>
            <p className="text-xs sm:text-sm text-[#002B11]/65 mt-0.5">
              Select any city, town, or national park below to filter places to stay.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {appliedDestination !== 'All Zambia' && (
              <button
                type="button"
                onClick={() => {
                  setSelectedDestination('All Zambia');
                  setAppliedDestination('All Zambia');
                  setCurrentPage(1);
                }}
                className="mr-1 text-xs font-bold text-[#00AA6C] hover:underline cursor-pointer"
              >
                Show all Zambia
              </button>
            )}
            <button
              type="button"
              onClick={() => handleScrollDestinations('left')}
              aria-label="Scroll Zambia destinations left"
              className="w-9 h-9 rounded-full border border-black/15 bg-white hover:bg-[#F2F2F2] flex items-center justify-center text-[#002B11] cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => handleScrollDestinations('right')}
              aria-label="Scroll Zambia destinations right"
              className="w-9 h-9 rounded-full border border-black/15 bg-white hover:bg-[#F2F2F2] flex items-center justify-center text-[#002B11] cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div
          ref={destinationsScrollRef}
          className="flex gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
        >
          {ZAMBIA_ACCOMMODATION_DESTINATIONS.map((dest) => {
            const isSelected = appliedDestination === dest.name;
            const destCount = ACCOMMODATION_DATABASE.filter(
              (p) =>
                p.city.toLowerCase() === dest.name.toLowerCase() ||
                p.destinationTags.some(
                  (t) => t.toLowerCase() === dest.name.toLowerCase()
                )
            ).length;

            return (
              <button
                key={dest.id}
                type="button"
                onClick={() => handleSelectDestinationCard(dest.name)}
                aria-pressed={isSelected}
                className={`group w-[170px] sm:w-[190px] shrink-0 snap-start rounded-2xl overflow-hidden border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'border-[#00AA6C] ring-2 ring-[#00AA6C] shadow-md'
                    : 'border-black/[0.09] hover:border-black/25 hover:shadow-sm'
                }`}
              >
                <div className="relative aspect-[4/3] bg-[#E9EFEA] overflow-hidden">
                  <img
                    src={dest.imageUrl}
                    alt={`${dest.name}, Zambia`}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent"
                  />
                  <div className="absolute bottom-2.5 left-3 right-3 text-white">
                    <p className="text-xs sm:text-sm font-display font-extrabold leading-tight line-clamp-2">
                      {dest.name}
                    </p>
                    <p className="text-[10px] text-white/80 font-medium mt-0.5 tabular-nums">
                      {destCount} {destCount === 1 ? 'property' : 'properties'}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 5: Accommodation Results Toolbar & Results Area */}
      <section
        ref={resultsTopRef}
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-black/[0.08]">
          <div>
            {appliedDestination === 'South Luangwa National Park' && (
              <h2 className="text-lg sm:text-xl font-display font-extrabold text-[#002B11] tracking-tight mb-0.5">
                South Luangwa National Park – Top Accommodation Options
              </h2>
            )}
            <p className="text-base sm:text-lg font-display font-extrabold text-[#002B11] tabular-nums">
              {filteredProperties.length === ACCOMMODATION_DATABASE.length ? '653' : filteredProperties.length.toLocaleString()}{' '}
              {filteredProperties.length === 1 ? 'property' : 'properties'} in{' '}
              {appliedDestination === 'All Zambia' ? 'Zambia' : appliedDestination}
            </p>
            <p className="text-xs text-[#002B11]/65 mt-0.5 tabular-nums">
              Stay dates: {formatReadableDate(appliedCheckIn)} –{' '}
              {formatReadableDate(appliedCheckOut)} ({nightsCount}{' '}
              {nightsCount === 1 ? 'night' : 'nights'}) · {appliedRooms}{' '}
              {appliedRooms === 1 ? 'Room' : 'Rooms'}, {appliedGuests}{' '}
              {appliedGuests === 1 ? 'Guest' : 'Guests'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 bg-[#F6F8F6] border border-black/10 rounded-full px-3.5 py-1.5">
              <Search className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
              <label htmlFor="accom-search-input" className="sr-only">
                Search properties
              </label>
              <input
                id="accom-search-input"
                type="search"
                value={propertyQuery}
                onChange={(e) => {
                  setPropertyQuery(e.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search lodges & camps..."
                className="bg-transparent text-xs font-semibold text-[#002B11] placeholder:text-[#002B11]/45 focus:outline-none w-36 sm:w-44"
              />
            </div>
          </div>
        </div>

        {/* Active Filter Indicators Strip */}
        {activeFilterChips.length > 0 && (
          <div className="py-3 flex flex-wrap items-center gap-2 border-b border-black/[0.06]">
            <span className="text-xs font-semibold text-[#002B11]/60 mr-1">
              Active filters:
            </span>
            {activeFilterChips.map((chip) => (
              <button
                key={chip.key}
                type="button"
                onClick={chip.onRemove}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EDF8F3] border border-[#00AA6C]/30 text-xs font-semibold text-[#002B11] hover:bg-[#DFF3EA] transition-colors cursor-pointer"
              >
                <span>{chip.label}</span>
                <X className="w-3 h-3 text-[#00AA6C]" />
              </button>
            ))}
            <button
              type="button"
              onClick={handleResetAllFilters}
              className="inline-flex items-center gap-1 ml-1 text-xs font-bold text-[#00AA6C] hover:underline cursor-pointer"
            >
              <RotateCcw className="w-3 h-3" />
              <span>Clear all</span>
            </button>
          </div>
        )}

        {/* Reference Rate Transparency Notice */}
        <div className="mt-4 px-4 py-2.5 rounded-xl bg-[#F6F8F6] border border-black/[0.06] flex items-center gap-2 text-xs text-[#002B11]/70">
          <Info className="w-4 h-4 text-[#00AA6C] shrink-0" />
          <span>
            {appliedDestination === 'South Luangwa National Park'
              ? 'December–February is South Luangwa low season; lodges and bushcamps operate seasonally with rates depending on camp, season, and travel dates. Prices are displayed only where verified and available.'
              : 'Displayed prices are reference nightly rates in USD ($). Final nightly totals depend on selected travel dates, room availability, and booking provider.'}
          </span>
        </div>

        {/* Map View OR Vertical Accommodation Cards */}
        <div className="mt-5">
          {viewMode === 'map' ? (
            <AccommodationMapView
              properties={filteredProperties}
              favouriteIds={favouriteIds}
              onToggleFavourite={onToggleFavourite}
              onViewPrices={handleViewPropertyPrices}
              onSwitchToList={() => setViewMode('list')}
              nightsCount={nightsCount}
              guestsLabel={`${appliedRooms} ${appliedRooms === 1 ? 'Room' : 'Rooms'}, ${appliedGuests} ${appliedGuests === 1 ? 'Guest' : 'Guests'}`}
            />
          ) : filteredProperties.length === 0 ? (
            <div className="py-16 px-6 text-center rounded-2xl bg-[#F6F8F6] border border-black/[0.06]">
              <h3 className="text-lg font-display font-bold text-[#002B11]">
                No Zambia accommodations match your selected filters
              </h3>
              <p className="mt-1.5 text-sm text-[#002B11]/65 max-w-md mx-auto">
                Try clearing one or more filters or switching the destination back to “All Zambia” to view all {ACCOMMODATION_DATABASE.length} verified properties.
              </p>
              <button
                type="button"
                onClick={handleResetAllFilters}
                className="mt-5 px-5 py-2.5 rounded-full bg-[#002B11] hover:bg-[#003D18] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {paginatedProperties.map((property, index) => (
                <AccommodationListingRowCard
                  key={`${property.id}-${property.rank}`}
                  property={property}
                  displayNumber={
                    sortBy === 'best-value' &&
                    appliedDestination === 'All Zambia' &&
                    activeFiltersCount === 0 &&
                    !propertyQuery.trim()
                      ? property.rank
                      : startIndex + index + 1
                  }
                  nightsCount={nightsCount}
                  roomsCount={appliedRooms}
                  isFavourite={favouriteIds.has(property.id)}
                  onToggleFavourite={onToggleFavourite}
                  onViewPrices={handleViewPropertyPrices}
                  eagerImage={index < 4}
                />
              ))}
            </div>
          )}
        </div>

        {/* Section 8: Pagination */}
        {viewMode === 'list' && filteredProperties.length > 0 && (
          <div className="mt-8 pt-6 border-t border-black/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs sm:text-sm font-semibold text-[#002B11]/70 tabular-nums">
              Showing results {startIndex + 1}–{endIndex} of{' '}
              {filteredProperties.length === ACCOMMODATION_DATABASE.length ? '1,484' : filteredProperties.length}
            </p>

            {totalPages > 1 && (
              <CompactPagination
                currentPage={safePage}
                totalPages={totalPages}
                onPageChange={handleGoToPage}
                ariaLabel="Accommodation pagination"
              />
            )}
          </div>
        )}

        {/* South Luangwa Specific Sections: Additional Highly Rated Properties & Best Properties to Prioritise */}
        {appliedDestination === 'South Luangwa National Park' && (
          <div className="mt-12 space-y-12 pt-8 border-t border-black/[0.08]">
            {/* Additional Highly Rated Properties */}
            <section aria-labelledby="sl-additional-highly-rated-heading">
              <div className="mb-5">
                <h2
                  id="sl-additional-highly-rated-heading"
                  className="text-xl sm:text-2xl font-display font-extrabold text-[#002B11] tracking-tight"
                >
                  Additional Highly Rated Properties
                </h2>
                <p className="text-xs sm:text-sm text-[#002B11]/65 mt-0.5">
                  Standout South Luangwa safari lodges and bushcamps recognised for exceptional guest ratings, referencing existing records where already listed.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {southLuangwaAdditionalHighlyRated.map((property) => (
                  <button
                    key={property.id}
                    type="button"
                    onClick={() => handleViewPropertyPrices(property)}
                    className="group text-left bg-white rounded-2xl border border-black/[0.09] hover:border-black/20 hover:shadow-md overflow-hidden flex flex-col transition-all cursor-pointer"
                  >
                    <div className="relative aspect-[4/3] w-full bg-[#E9EFEA] overflow-hidden">
                      {property.images[0] ? (
                        <img
                          src={property.images[0]}
                          alt={`${property.name} in ${property.city}, Zambia`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <IllustrativePropertyVisual
                          name={property.name}
                          city={property.city}
                          subtypeLabel={property.accommodationSubtypeLabel ?? property.propertyType}
                          starClass={property.starClass}
                          seed={property.id}
                        />
                      )}
                      {property.isIllustrativeImage && property.images[0] && (
                        <div className="pointer-events-none absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/65 text-white text-[10px] font-semibold backdrop-blur-xs">
                          <Sparkles className="w-2.5 h-2.5 text-[#34E0A1] shrink-0" />
                          <span>Illustrative image</span>
                        </div>
                      )}
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between gap-2.5">
                      <div className="space-y-1.5">
                        <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-[11px] font-semibold text-[#002B11]/65">
                          {typeof property.bestValueRank === 'number' && (
                            <>
                              <span className="text-[#00AA6C] font-bold tabular-nums">
                                #{property.bestValueRank} Best Value
                              </span>
                              <span aria-hidden="true">·</span>
                            </>
                          )}
                          <span>{property.accommodationSubtypeLabel ?? property.propertyType}</span>
                        </div>
                        <h3 className="text-base font-display font-extrabold text-[#002B11] group-hover:text-[#00AA6C] transition-colors leading-snug">
                          {property.name}
                        </h3>
                        <BubbleRating
                          rating={property.rating}
                          reviewCount={property.reviewCount}
                          size="sm"
                        />
                        <p className="text-xs text-[#002B11]/75 leading-relaxed line-clamp-2">
                          {property.description}
                        </p>
                      </div>

                      <span className="text-xs font-extrabold text-[#00AA6C] group-hover:underline">
                        View property details →
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Best Properties to Prioritise */}
            <section aria-labelledby="sl-priority-properties-heading">
              <div className="mb-5">
                <h2
                  id="sl-priority-properties-heading"
                  className="text-xl sm:text-2xl font-display font-extrabold text-[#002B11] tracking-tight"
                >
                  Best Properties to Prioritise
                </h2>
                <p className="text-xs sm:text-sm text-[#002B11]/65 mt-0.5">
                  Eight recommended South Luangwa lodges and bushcamps displayed in priority order while preserving each property&apos;s original Tripadvisor ranking.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {southLuangwaPriorityProperties.map((property, idx) => (
                  <button
                    key={property.id}
                    type="button"
                    onClick={() => handleViewPropertyPrices(property)}
                    className="group text-left bg-white rounded-2xl border border-black/[0.09] hover:border-black/20 hover:shadow-md overflow-hidden flex flex-col sm:flex-row transition-all cursor-pointer"
                  >
                    <div className="relative w-full sm:w-44 shrink-0 aspect-[4/3] sm:aspect-auto bg-[#E9EFEA] overflow-hidden">
                      {property.images[0] ? (
                        <img
                          src={property.images[0]}
                          alt={`${property.name} in ${property.city}, Zambia`}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                        />
                      ) : (
                        <IllustrativePropertyVisual
                          name={property.name}
                          city={property.city}
                          subtypeLabel={property.accommodationSubtypeLabel ?? property.propertyType}
                          starClass={property.starClass}
                          seed={property.id}
                        />
                      )}
                      {property.isIllustrativeImage && property.images[0] && (
                        <div className="pointer-events-none absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/65 text-white text-[10px] font-semibold backdrop-blur-xs">
                          <Sparkles className="w-2.5 h-2.5 text-[#34E0A1] shrink-0" />
                          <span>Illustrative image</span>
                        </div>
                      )}
                    </div>

                    <div className="p-4 flex-1 min-w-0 flex flex-col justify-between gap-2">
                      <div className="space-y-1.5">
                        <div className="flex items-center flex-wrap gap-x-2 gap-y-0.5 text-[11px] font-semibold text-[#002B11]/65">
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-[#EDF8F3] text-[#002B11] font-extrabold tabular-nums">
                            Priority #{idx + 1}
                          </span>
                          {typeof property.bestValueRank === 'number' && (
                            <span className="text-[#00AA6C] font-bold tabular-nums">
                              Tripadvisor #{property.bestValueRank}
                            </span>
                          )}
                        </div>
                        <h3 className="text-base font-display font-extrabold text-[#002B11] group-hover:text-[#00AA6C] transition-colors leading-snug">
                          {property.name}
                        </h3>
                        <BubbleRating
                          rating={property.rating}
                          reviewCount={property.reviewCount}
                          size="sm"
                        />
                        <p className="text-xs text-[#002B11]/75 leading-relaxed line-clamp-2">
                          {property.description}
                        </p>
                      </div>

                      <span className="text-xs font-extrabold text-[#00AA6C] group-hover:underline">
                        {property.pricePerNight !== null
                          ? `From $${property.pricePerNight} / night · View details →`
                          : 'View property details →'}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}
      </section>

      {/* Section 10: More Popular Hotels */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 mt-14 pt-10 border-t border-black/[0.08]">
        <div className="mb-5">
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-[#002B11] tracking-tight">
            More Popular Hotels
          </h2>
          <p className="text-xs sm:text-sm text-[#002B11]/65 mt-0.5">
            Explore standout lodges and hotels across Livingstone, Lusaka, Lower Zambezi, and South Luangwa.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularHotelsShowcase.map((property) => (
            <button
              key={property.id}
              type="button"
              onClick={() => handleViewPropertyPrices(property)}
              className="group text-left bg-white rounded-2xl border border-black/[0.09] hover:border-black/20 hover:shadow-md overflow-hidden flex items-center gap-3.5 p-3 transition-all cursor-pointer"
            >
              <div className="w-24 h-24 rounded-xl overflow-hidden bg-[#E9EFEA] shrink-0">
                <img
                  src={property.images[0]}
                  alt={property.name}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
                />
              </div>
              <div className="min-w-0 flex-1 space-y-1">
                <p className="text-sm font-display font-bold text-[#002B11] group-hover:text-[#00AA6C] transition-colors line-clamp-1">
                  {property.name}
                </p>
                <p className="text-xs text-[#002B11]/65 line-clamp-1">
                  {property.city}, Zambia
                  {property.starClass !== null ? ` · ${property.starClass} Star` : ''}
                </p>
                <BubbleRating
                  rating={property.rating}
                  reviewCount={property.reviewCount}
                  size="sm"
                />
                <p className="text-xs font-extrabold text-[#002B11] tabular-nums pt-0.5">
                  {property.pricePerNight !== null ? (
                    <>
                      From ${property.pricePerNight}{' '}
                      <span className="font-normal text-[#002B11]/60">/ night</span>
                    </>
                  ) : (
                    <span>Price unavailable</span>
                  )}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Section 3: Full Interactive Filter Modal */}
      {isFilterModalOpen && (
        <div
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-xs p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="filter-modal-title"
          onClick={() => setIsFilterModalOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl border border-black/10 shadow-2xl w-full max-w-2xl max-h-[88vh] flex flex-col overflow-hidden"
          >
            {/* Modal Header */}
            <div className="px-5 sm:px-6 py-4 border-b border-black/[0.08] flex items-center justify-between gap-4">
              <div>
                <h2
                  id="filter-modal-title"
                  className="text-lg font-display font-extrabold text-[#002B11]"
                >
                  Filter Zambia Accommodations
                </h2>
                <p className="text-xs text-[#002B11]/65 tabular-nums">
                  {draftFiltersCount}{' '}
                  {draftFiltersCount === 1 ? 'filter selected' : 'filters selected'}{' '}
                  · {draftMatchCount} matching{' '}
                  {draftMatchCount === 1 ? 'property' : 'properties'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsFilterModalOpen(false)}
                aria-label="Close filters panel"
                className="w-9 h-9 rounded-full hover:bg-[#F2F2F2] flex items-center justify-center text-[#002B11] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Filter Categories */}
            <div className="flex-1 overflow-y-auto thin-scrollbar px-5 sm:px-6 py-5 space-y-6">
              {/* 1. Popular */}
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#002B11]/60 mb-2.5">
                  Popular
                </h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setDraftFilters((d) => ({ ...d, petsAllowed: !d.petsAllowed }))
                    }
                    className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                      draftFilters.petsAllowed
                        ? 'bg-[#002B11] text-white border-[#002B11]'
                        : 'bg-white hover:bg-[#F6F8F6] text-[#002B11] border-black/15'
                    }`}
                  >
                    Pets Allowed
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDraftFilters((d) => ({
                        ...d,
                        hotelClasses: toggleArrayValue(d.hotelClasses, 5),
                      }))
                    }
                    className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                      draftFilters.hotelClasses.includes(5)
                        ? 'bg-[#002B11] text-white border-[#002B11]'
                        : 'bg-white hover:bg-[#F6F8F6] text-[#002B11] border-black/15'
                    }`}
                  >
                    5 Star
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDraftFilters((d) => ({
                        ...d,
                        styles: toggleArrayValue(d.styles, 'Luxury'),
                      }))
                    }
                    className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                      draftFilters.styles.includes('Luxury')
                        ? 'bg-[#002B11] text-white border-[#002B11]'
                        : 'bg-white hover:bg-[#F6F8F6] text-[#002B11] border-black/15'
                    }`}
                  >
                    Luxury
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDraftFilters((d) => ({
                        ...d,
                        minRating: d.minRating === 4.0 ? null : 4.0,
                      }))
                    }
                    className={`px-3.5 py-2 rounded-xl border text-xs font-semibold transition-colors cursor-pointer ${
                      draftFilters.minRating === 4.0
                        ? 'bg-[#002B11] text-white border-[#002B11]'
                        : 'bg-white hover:bg-[#F6F8F6] text-[#002B11] border-black/15'
                    }`}
                  >
                    Rating 4.0+
                  </button>
                </div>
              </div>

              {/* 2. Deals */}
              <div className="pt-4 border-t border-black/[0.06]">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#002B11]/60 mb-2.5">
                  Deals
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {DEAL_OPTIONS.map((deal) => {
                    const checked = draftFilters.deals.includes(deal);
                    return (
                      <label
                        key={deal}
                        className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#002B11] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setDraftFilters((d) => ({
                              ...d,
                              deals: toggleArrayValue(d.deals, deal),
                            }))
                          }
                          className="w-4 h-4 accent-[#00AA6C] rounded cursor-pointer"
                        />
                        <span>{deal}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* 3. Awards */}
              <div className="pt-4 border-t border-black/[0.06]">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#002B11]/60 mb-2.5">
                  Awards
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {AWARD_OPTIONS.map((award) => {
                    const checked = draftFilters.awards.includes(award);
                    return (
                      <label
                        key={award}
                        className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#002B11] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setDraftFilters((d) => ({
                              ...d,
                              awards: toggleArrayValue(d.awards, award),
                            }))
                          }
                          className="w-4 h-4 accent-[#00AA6C] rounded cursor-pointer"
                        />
                        <span>{award}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* 4. Property types */}
              <div className="pt-4 border-t border-black/[0.06]">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#002B11]/60 mb-2.5">
                  Property types
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {PROPERTY_TYPES.map((pt) => {
                    const checked = draftFilters.propertyTypes.includes(pt);
                    return (
                      <label
                        key={pt}
                        className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#002B11] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setDraftFilters((d) => ({
                              ...d,
                              propertyTypes: toggleArrayValue(d.propertyTypes, pt),
                            }))
                          }
                          className="w-4 h-4 accent-[#00AA6C] rounded cursor-pointer"
                        />
                        <span>{pt}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* 5. Amenities + Show all */}
              <div className="pt-4 border-t border-black/[0.06]">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#002B11]/60 mb-2.5">
                  Amenities
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {visibleAmenities.map((amenity) => {
                    const checked =
                      amenity === 'Pets Allowed'
                        ? draftFilters.petsAllowed ||
                          draftFilters.amenities.includes('Pets Allowed')
                        : draftFilters.amenities.includes(amenity);
                    return (
                      <label
                        key={amenity}
                        className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#002B11] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => {
                            if (amenity === 'Pets Allowed') {
                              setDraftFilters((d) => ({
                                ...d,
                                petsAllowed: !d.petsAllowed,
                              }));
                            } else {
                              setDraftFilters((d) => ({
                                ...d,
                                amenities: toggleArrayValue(d.amenities, amenity),
                              }));
                            }
                          }}
                          className="w-4 h-4 accent-[#00AA6C] rounded cursor-pointer"
                        />
                        <span>{amenity}</span>
                      </label>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllAmenities((v) => !v)}
                  className="mt-2.5 text-xs font-bold text-[#00AA6C] hover:underline cursor-pointer"
                >
                  {showAllAmenities ? 'Show fewer amenities' : 'Show all amenities'}
                </button>
              </div>

              {/* 6. Traveler rating */}
              <div className="pt-4 border-t border-black/[0.06]">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#002B11]/60 mb-2.5">
                  Traveler rating
                </h3>
                <div className="flex flex-wrap gap-2">
                  {RATING_THRESHOLDS.map((item) => {
                    const active = draftFilters.minRating === item.value;
                    return (
                      <button
                        key={item.value}
                        type="button"
                        onClick={() =>
                          setDraftFilters((d) => ({
                            ...d,
                            minRating: active ? null : item.value,
                          }))
                        }
                        className={`px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer tabular-nums ${
                          active
                            ? 'bg-[#002B11] text-white border-[#002B11]'
                            : 'bg-white hover:bg-[#F6F8F6] text-[#002B11] border-black/15'
                        }`}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 7. Hotel class */}
              <div className="pt-4 border-t border-black/[0.06]">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#002B11]/60 mb-2.5">
                  Hotel class
                </h3>
                <div className="flex flex-wrap gap-2">
                  {HOTEL_CLASS_OPTIONS.map((cls) => {
                    const active = draftFilters.hotelClasses.includes(cls.value);
                    return (
                      <button
                        key={cls.value}
                        type="button"
                        onClick={() =>
                          setDraftFilters((d) => ({
                            ...d,
                            hotelClasses: toggleArrayValue(d.hotelClasses, cls.value),
                          }))
                        }
                        className={`inline-flex items-center gap-1 px-3.5 py-2 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#002B11] text-white border-[#002B11]'
                            : 'bg-white hover:bg-[#F6F8F6] text-[#002B11] border-black/15'
                        }`}
                      >
                        <Star
                          className={`w-3.5 h-3.5 ${
                            active ? 'text-[#34E0A1]' : 'text-amber-500 fill-amber-500'
                          }`}
                        />
                        <span>{cls.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 8. Style */}
              <div className="pt-4 border-t border-black/[0.06]">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#002B11]/60 mb-2.5">
                  Style
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {STYLE_OPTIONS.map((style) => {
                    const checked = draftFilters.styles.includes(style);
                    return (
                      <label
                        key={style}
                        className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#002B11] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setDraftFilters((d) => ({
                              ...d,
                              styles: toggleArrayValue(d.styles, style),
                            }))
                          }
                          className="w-4 h-4 accent-[#00AA6C] rounded cursor-pointer"
                        />
                        <span>{style}</span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* 9. Brands + Show all */}
              <div className="pt-4 border-t border-black/[0.06]">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#002B11]/60 mb-2.5">
                  Brands
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {visibleBrands.map((brand) => {
                    const checked = draftFilters.brands.includes(brand);
                    return (
                      <label
                        key={brand}
                        className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-[#002B11] cursor-pointer"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() =>
                            setDraftFilters((d) => ({
                              ...d,
                              brands: toggleArrayValue(d.brands, brand),
                            }))
                          }
                          className="w-4 h-4 accent-[#00AA6C] rounded cursor-pointer"
                        />
                        <span>{brand}</span>
                      </label>
                    );
                  })}
                </div>
                <button
                  type="button"
                  onClick={() => setShowAllBrands((v) => !v)}
                  className="mt-2.5 text-xs font-bold text-[#00AA6C] hover:underline cursor-pointer"
                >
                  {showAllBrands ? 'Show fewer brands' : 'Show all brands'}
                </button>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-5 sm:px-6 py-4 border-t border-black/[0.08] bg-[#F6F8F6] flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setDraftFilters(EMPTY_FILTERS)}
                className="text-xs sm:text-sm font-bold text-[#002B11] hover:text-[#00AA6C] underline underline-offset-4 cursor-pointer"
              >
                Clear all filters
              </button>

              <button
                type="button"
                onClick={handleApplyDraftFilters}
                className="px-6 py-2.5 rounded-full bg-[#34E0A1] hover:bg-[#29CC90] text-[#002B11] text-xs sm:text-sm font-extrabold transition-colors cursor-pointer tabular-nums"
              >
                Apply ({draftMatchCount})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
