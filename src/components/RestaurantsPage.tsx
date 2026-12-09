import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpDown,
  Check,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Globe,
  Heart,
  Home,
  List,
  Map as MapIcon,
  MapPin,
  Quote,
  RotateCcw,
  Search,
  SlidersHorizontal,
  Utensils,
  X,
} from 'lucide-react';
import {
  CUISINE_ORIGIN_OPTIONS,
  CuisineOriginOption,
  DIETARY_OPTIONS,
  DISH_FILTERS,
  DietaryOption,
  DishOption,
  ESTABLISHMENT_TYPES,
  EstablishmentType,
  GREAT_FOR_OPTIONS,
  GreatForOption,
  LIVINGSTONE_SPONSORED_RESTAURANT,
  LUSAKA_FEATURED_COLLECTIONS,
  MEAL_TYPES,
  MealType,
  PRICE_TIER_FILTERS,
  PriceTierOption,
  RESTAURANTS_DATABASE,
  RESTAURANTS_PAGE_SIZE,
  RESTAURANT_CUISINE_FILTERS,
  RESTAURANT_FEATURE_OPTIONS,
  RESTAURANT_LOCATION_FILTERS,
  RestaurantCity,
  RestaurantCollectionId,
  RestaurantCuisineFilter,
  RestaurantDestinationName,
  RestaurantEntry,
  RestaurantFeatureOption,
  ZAMBIA_RESTAURANT_DESTINATIONS,
  getRestaurantOpenStatus,
} from '../data/restaurantsData';
import { SearchCriteria } from '../types/booking';
import {
  compareByHighestRated,
  compareByMostReviewed,
  compareByPriceAvailableAndMostReviewed,
  hasAvailablePrice,
} from '../utils/sorting';
import { BubbleRating } from './BubbleRating';
import { CompactPagination } from './CompactPagination';
import { RestaurantsMapView } from './RestaurantsMapView';

export type RestaurantsSortOption =
  | 'price-available-most-reviewed'
  | 'most-reviewed'
  | 'highest-rated'
  | 'recommended'
  | 'alphabetical'
  | 'alphabetical-desc'
  | 'price-asc'
  | 'price-desc'
  | 'open-now';

const SORT_OPTIONS: { value: RestaurantsSortOption; label: string }[] = [
  {
    value: 'price-available-most-reviewed',
    label: 'Price Available + Most Reviewed',
  },
  { value: 'most-reviewed', label: 'Most Reviewed' },
  { value: 'highest-rated', label: 'Highest Rated' },
  { value: 'recommended', label: 'Recommended' },
  { value: 'alphabetical', label: 'A–Z' },
  { value: 'alphabetical-desc', label: 'Z–A' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'open-now', label: 'Open Now First' },
];

const RATING_THRESHOLDS: { value: number; label: string }[] = [
  { value: 5.0, label: '5.0 and above' },
  { value: 4.5, label: '4.5 and above' },
  { value: 4.0, label: '4.0 and above' },
  { value: 3.5, label: '3.5 and above' },
  { value: 3.0, label: '3.0 and above' },
];

const priceTierRank = (tier: PriceTierOption | null): number => {
  if (tier === 'Cheap Eats') return 1;
  if (tier === 'Mid-range') return 2;
  if (tier === 'Fine Dining') return 3;
  return 99;
};

interface RestaurantsPageProps {
  search: SearchCriteria;
  onUpdateSearch: (patch: Partial<SearchCriteria>) => void;
  favouriteIds: Set<string>;
  onToggleFavourite: (id: string) => void;
  onNavigateHome: () => void;
  onBackToDestinations?: () => void;
  initialDestination?: RestaurantDestinationName | null;
  initialCollection?: RestaurantCollectionId | null;
  onSelectRestaurant: (restaurant: RestaurantEntry) => void;
}

interface RestaurantRowCardProps {
  restaurant: RestaurantEntry;
  displayNumber?: number;
  hideNumber?: boolean;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
  onSelect: (restaurant: RestaurantEntry) => void;
}

const RestaurantListingRowCard: React.FC<RestaurantRowCardProps> = ({
  restaurant,
  displayNumber,
  hideNumber = false,
  isFavourite,
  onToggleFavourite,
  onSelect,
}) => {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);

  const photos = restaurant.images.length > 0 ? restaurant.images : [];
  const currentSrc = photos[photoIdx] || '';
  const activePhotoCaption = restaurant.photoCaptions?.[photoIdx] || restaurant.photoCaptions?.[0];
  const openStatus = getRestaurantOpenStatus(restaurant);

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
      {/* Left: Restaurant Photography & Multi-photo Controls */}
      <div className="relative w-full md:w-[300px] lg:w-[320px] shrink-0 aspect-[4/3] bg-[#E9EFEA] overflow-hidden select-none flex flex-col justify-between">
        <button
          type="button"
          onClick={() => onSelect(restaurant)}
          aria-label={`View menu highlights and details for ${restaurant.name}`}
          className="block w-full flex-1 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C]"
        >
          {currentSrc && !imgFailed ? (
            <img
              src={currentSrc}
              alt={`${restaurant.name} in ${restaurant.city}, Zambia`}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-[#E7EEE9] text-[#002B11] p-5 text-center">
              <Utensils className="w-7 h-7 text-[#00AA6C]" />
              <span className="mt-2 text-xs font-display font-bold line-clamp-1">
                {restaurant.name}
              </span>
              <span className="mt-0.5 text-[11px] text-[#002B11]/65">
                {restaurant.city}, Zambia · {restaurant.cuisineLabel}
              </span>
            </div>
          )}
        </button>

        {/* Photo caption strip */}
        {activePhotoCaption && (
          <div className="absolute inset-x-0 bottom-0 bg-black/65 px-2.5 py-1 text-[10px] text-white/95 line-clamp-1 pointer-events-none flex items-center justify-between gap-1">
            <span className="truncate">{activePhotoCaption}</span>
            {restaurant.isIllustrativeVisual && (
              <span className="shrink-0 text-[9px] font-mono uppercase bg-white/20 px-1 rounded text-white">
                Illustrative visual
              </span>
            )}
          </div>
        )}

        {/* Heart Favourites Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavourite(restaurant.id);
          }}
          aria-pressed={isFavourite}
          aria-label={
            isFavourite
              ? `Remove ${restaurant.name} from favourites`
              : `Save ${restaurant.name} to favourites`
          }
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34E0A1] ${
            isFavourite
              ? 'bg-[#002B11] text-[#34E0A1]'
              : 'bg-white/95 hover:bg-white text-[#002B11]'
          }`}
        >
          <Heart
            className="w-4 h-4"
            fill={isFavourite ? 'currentColor' : 'none'}
          />
        </button>

        {/* Multi-photo switcher */}
        {photos.length > 1 && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-6 h-12 bg-gradient-to-t from-black/55 to-transparent"
            />
            <button
              type="button"
              onClick={handlePrevPhoto}
              aria-label={`Previous photo of ${restaurant.name}`}
              className="opacity-90 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 transition-opacity absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNextPhoto}
              aria-label={`Next photo of ${restaurant.name}`}
              className="opacity-90 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 transition-opacity absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10">
              {photos.map((_, idx) => (
                <button
                  key={`${restaurant.id}-dot-${idx}`}
                  type="button"
                  aria-label={`Photo ${idx + 1} of ${photos.length}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    setImgFailed(false);
                    setPhotoIdx(idx);
                  }}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === photoIdx
                      ? 'w-5 bg-[#34E0A1]'
                      : 'w-2 bg-white/75 hover:bg-white'
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Right: Structured Restaurant Content */}
      <div className="flex-1 min-w-0 p-5 flex flex-col justify-between gap-3.5">
        <div className="space-y-2">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div className="flex items-center gap-2 flex-wrap">
              {restaurant.isSponsored && (
                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-900 border border-amber-300 text-[10px] font-extrabold uppercase tracking-wider">
                  Sponsored
                </span>
              )}
              <button
                type="button"
                onClick={() => onSelect(restaurant)}
                className="text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C] rounded-md"
              >
                <h2 className="text-lg sm:text-xl font-display font-extrabold text-[#002B11] leading-snug group-hover:text-[#00AA6C] transition-colors">
                  {!hideNumber && displayNumber !== undefined && (
                    <span className="tabular-nums mr-1.5">{displayNumber}.</span>
                  )}
                  {restaurant.name}
                </h2>
              </button>
            </div>

            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 ${
                openStatus.statusType === 'open'
                  ? 'bg-[#EDF8F3] text-[#00AA6C] border border-[#00AA6C]/25'
                  : openStatus.statusType === 'permanently-closed'
                    ? 'bg-rose-50 text-rose-800 border border-rose-200'
                    : 'bg-[#F2F2F2] text-[#002B11]/70 border border-black/10'
              }`}
            >
              <Clock className="w-3 h-3 shrink-0" />
              <span>{openStatus.label}</span>
            </span>
          </div>

          {/* Classification note */}
          {restaurant.classificationNote && (
            <div className="text-[11px] font-semibold text-[#00AA6C]">
              {restaurant.classificationNote}
            </div>
          )}

          {/* Traveler Rating & Review Count */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            {restaurant.rating !== null ? (
              <>
                <BubbleRating
                  rating={restaurant.rating}
                  reviewCount={restaurant.reviewCount ?? undefined}
                  size="md"
                />
                {restaurant.reviewCount !== null && (
                  <span className="text-xs text-[#002B11]/60 tabular-nums">
                    {restaurant.reviewCount.toLocaleString()}{' '}
                    {restaurant.reviewCount === 1 ? 'review' : 'reviews'}
                  </span>
                )}
              </>
            ) : (
              <span className="text-xs font-medium text-[#002B11]/55">
                Traveler rating pending verification ·{' '}
                {restaurant.establishmentTypes.join(', ')}
              </span>
            )}
          </div>

          {/* Unboxed Metadata Line */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#002B11]/70">
            <span className="font-semibold text-[#002B11]">
              {restaurant.cuisineLabel}
            </span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 text-[#002B11]/80">
              <Globe className="w-3 h-3 text-[#00AA6C] shrink-0" />
              <span>Origin: {restaurant.cuisineOrigins.join(', ')}</span>
            </span>
            {restaurant.priceCategory && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-bold text-[#002B11]">
                  {restaurant.priceCategory}
                  {restaurant.priceTier ? ` (${restaurant.priceTier})` : ''}
                </span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
              {restaurant.address}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-[#002B11]/80 leading-relaxed">
            {restaurant.shortDescription}
          </p>

          {/* Highlighted Customer Review Snippet */}
          {(restaurant.featuredReview || restaurant.secondaryReviewExcerpt) && (
            <div className="space-y-1 pt-0.5">
              {restaurant.featuredReview && (
                <div className="flex items-start gap-2 text-xs text-[#002B11]/75 italic">
                  <Quote className="w-3.5 h-3.5 text-[#00AA6C] shrink-0 mt-0.5" />
                  <span className="line-clamp-2">
                    “{restaurant.featuredReview.excerpt}”
                  </span>
                </div>
              )}
              {restaurant.secondaryReviewExcerpt && (
                <div className="flex items-start gap-2 text-xs text-[#002B11]/70 italic">
                  <Quote className="w-3.5 h-3.5 text-[#00AA6C]/70 shrink-0 mt-0.5" />
                  <span className="line-clamp-2">
                    “{restaurant.secondaryReviewExcerpt}”
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Verified Dietary Options + Signature Highlights */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pt-0.5 text-[11px] text-[#002B11]/75">
            {restaurant.highlights.slice(0, 2).map((highlight) => (
              <span key={highlight} className="inline-flex items-center gap-1">
                <Check className="w-3 h-3 text-[#00AA6C] shrink-0" />
                <span>{highlight}</span>
              </span>
            ))}
            {restaurant.dietaryRestrictions.length > 0 && (
              <span className="inline-flex items-center gap-1 font-semibold text-[#00AA6C]">
                <span>·</span>
                <span>{restaurant.dietaryRestrictions.join(' · ')}</span>
              </span>
            )}
          </div>
        </div>

        <div className="pt-3 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3">
          <div className="text-xs text-[#002B11]/65 flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
            <span>{restaurant.schedule.summary}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {restaurant.menuUrl && (
              <a
                href={restaurant.menuUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-black/15 hover:border-[#002B11] text-xs font-bold text-[#002B11] transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-3 h-3 text-[#00AA6C]" />
                <span>Menu</span>
              </a>
            )}
            <button
              type="button"
              onClick={() => onSelect(restaurant)}
              className="px-4 py-2 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap"
            >
              View details
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export const RestaurantsPage: React.FC<RestaurantsPageProps> = ({
  favouriteIds,
  onToggleFavourite,
  onNavigateHome,
  onBackToDestinations,
  initialDestination = null,
  initialCollection = null,
  onSelectRestaurant,
}) => {
  const [query, setQuery] = useState<string>('');
  const [selectedLocations, setSelectedLocations] = useState<RestaurantCity[]>(
    () => (initialDestination ? [initialDestination] : [])
  );
  const [selectedEstablishments, setSelectedEstablishments] = useState<
    EstablishmentType[]
  >([]);
  const [selectedMeals, setSelectedMeals] = useState<MealType[]>([]);
  const [selectedCuisines, setSelectedCuisines] = useState<
    RestaurantCuisineFilter[]
  >([]);
  const [selectedOrigins, setSelectedOrigins] = useState<CuisineOriginOption[]>(
    []
  );
  const [selectedDishes, setSelectedDishes] = useState<DishOption[]>([]);
  const [selectedPriceTiers, setSelectedPriceTiers] = useState<
    PriceTierOption[]
  >([]);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [onlyOpenNow, setOnlyOpenNow] = useState<boolean>(false);
  const [selectedDietary, setSelectedDietary] = useState<DietaryOption[]>([]);
  const [selectedGreatFor, setSelectedGreatFor] = useState<GreatForOption[]>(
    []
  );
  const [selectedFeatures, setSelectedFeatures] = useState<
    RestaurantFeatureOption[]
  >([]);
  const [activeCollection, setActiveCollection] =
    useState<RestaurantCollectionId | null>(initialCollection);

  const [showAllCuisines, setShowAllCuisines] = useState<boolean>(false);
  const [showAllOrigins, setShowAllOrigins] = useState<boolean>(false);
  const [showAllDishes, setShowAllDishes] = useState<boolean>(false);
  const [showAllGreatFor, setShowAllGreatFor] = useState<boolean>(false);
  const [showAllFeatures, setShowAllFeatures] = useState<boolean>(false);

  const [sortBy, setSortBy] = useState<RestaurantsSortOption>(
    'price-available-most-reviewed'
  );
  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');
  const [isDesktopFiltersOpen, setIsDesktopFiltersOpen] =
    useState<boolean>(true);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] =
    useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const listingsResultsRef = useRef<HTMLDivElement | null>(null);

  const activeSingleDestinationMeta = useMemo(() => {
    if (selectedLocations.length !== 1) return null;
    const targetName = selectedLocations[0];
    return (
      ZAMBIA_RESTAURANT_DESTINATIONS.find((dest) => dest.name === targetName) ??
      null
    );
  }, [selectedLocations]);

  const isLusakaView = activeSingleDestinationMeta?.name === 'Lusaka';
  const isLivingstoneView = activeSingleDestinationMeta?.name === 'Livingstone';

  const activeFilterCount =
    (query.trim().length > 0 ? 1 : 0) +
    (isLusakaView || isLivingstoneView ? 0 : selectedLocations.length) +
    selectedEstablishments.length +
    selectedMeals.length +
    selectedCuisines.length +
    selectedOrigins.length +
    selectedDishes.length +
    selectedPriceTiers.length +
    (minRating !== null ? 1 : 0) +
    (onlyOpenNow ? 1 : 0) +
    selectedDietary.length +
    selectedGreatFor.length +
    selectedFeatures.length +
    (activeCollection !== null ? 1 : 0);

  const hasActiveFilters = activeFilterCount > 0;

  const activeCollectionMeta = useMemo(() => {
    if (!activeCollection) return null;
    return (
      LUSAKA_FEATURED_COLLECTIONS.find((c) => c.id === activeCollection) ?? null
    );
  }, [activeCollection]);

  const filteredAndSortedRestaurants = useMemo(() => {
    const q = query.trim().toLowerCase();
    const collectionOrderMap = activeCollectionMeta
      ? new Map(activeCollectionMeta.restaurantIds.map((id, idx) => [id, idx]))
      : null;

    const filtered = RESTAURANTS_DATABASE.filter((restaurant) => {
      if (q) {
        const haystack = [
          restaurant.name,
          restaurant.city,
          restaurant.address,
          restaurant.neighborhood,
          restaurant.cuisineLabel,
          ...restaurant.cuisines,
          ...restaurant.cuisineOrigins,
          ...restaurant.dishes,
          ...restaurant.establishmentTypes,
          restaurant.shortDescription,
          ...restaurant.highlights,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (
        selectedLocations.length > 0 &&
        !selectedLocations.includes(restaurant.city)
      ) {
        return false;
      }

      if (
        activeCollection &&
        (!collectionOrderMap || !collectionOrderMap.has(restaurant.id))
      ) {
        return false;
      }

      if (
        selectedEstablishments.length > 0 &&
        !selectedEstablishments.some((t) =>
          restaurant.establishmentTypes.includes(t)
        )
      ) {
        return false;
      }

      if (
        selectedMeals.length > 0 &&
        !selectedMeals.some((m) => restaurant.mealTypes.includes(m))
      ) {
        return false;
      }

      if (
        selectedCuisines.length > 0 &&
        !selectedCuisines.some((c) => restaurant.cuisines.includes(c))
      ) {
        return false;
      }

      if (
        selectedOrigins.length > 0 &&
        !selectedOrigins.some((o) => restaurant.cuisineOrigins.includes(o))
      ) {
        return false;
      }

      if (
        selectedDishes.length > 0 &&
        !selectedDishes.some((d) => restaurant.dishes.includes(d))
      ) {
        return false;
      }

      if (
        selectedPriceTiers.length > 0 &&
        (!restaurant.priceTier ||
          !selectedPriceTiers.includes(restaurant.priceTier))
      ) {
        return false;
      }

      if (
        minRating !== null &&
        (restaurant.rating === null || restaurant.rating < minRating)
      ) {
        return false;
      }

      if (onlyOpenNow && !getRestaurantOpenStatus(restaurant).isOpen) {
        return false;
      }

      if (
        selectedDietary.length > 0 &&
        !selectedDietary.some((d) => restaurant.dietaryRestrictions.includes(d))
      ) {
        return false;
      }

      if (
        selectedGreatFor.length > 0 &&
        !selectedGreatFor.some((g) => restaurant.greatFor.includes(g))
      ) {
        return false;
      }

      if (
        selectedFeatures.length > 0 &&
        !selectedFeatures.some((f) => restaurant.features.includes(f))
      ) {
        return false;
      }

      return true;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-available-most-reviewed') {
      sorted.sort((a, b) =>
        compareByPriceAvailableAndMostReviewed(
          a,
          b,
          (item) =>
            Array.isArray(item.diningOptions) &&
            item.diningOptions.some((opt) => hasAvailablePrice(opt.unitPrice))
        )
      );
    } else if (sortBy === 'most-reviewed') {
      sorted.sort(compareByMostReviewed);
    } else if (sortBy === 'highest-rated') {
      sorted.sort(compareByHighestRated);
    } else if (sortBy === 'recommended') {
      if (collectionOrderMap) {
        sorted.sort(
          (a, b) =>
            (collectionOrderMap.get(a.id) ?? 999) -
            (collectionOrderMap.get(b.id) ?? 999)
        );
      } else {
        sorted.sort(
          (a, b) => b.popularityScore - a.popularityScore || a.rank - b.rank
        );
      }
    } else if (sortBy === 'open-now') {
      sorted.sort((a, b) => {
        const aOpen = getRestaurantOpenStatus(a).isOpen ? 1 : 0;
        const bOpen = getRestaurantOpenStatus(b).isOpen ? 1 : 0;
        return bOpen - aOpen || compareByMostReviewed(a, b);
      });
    } else if (sortBy === 'price-asc') {
      sorted.sort((a, b) => {
        const diff = priceTierRank(a.priceTier) - priceTierRank(b.priceTier);
        return diff !== 0 ? diff : compareByMostReviewed(a, b);
      });
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => {
        const aRank = a.priceTier === null ? -1 : priceTierRank(a.priceTier);
        const bRank = b.priceTier === null ? -1 : priceTierRank(b.priceTier);
        const diff = bRank - aRank;
        return diff !== 0 ? diff : compareByMostReviewed(a, b);
      });
    } else if (sortBy === 'alphabetical') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'alphabetical-desc') {
      sorted.sort((a, b) => b.name.localeCompare(a.name));
    }

    return sorted;
  }, [
    query,
    selectedLocations,
    activeCollection,
    activeCollectionMeta,
    selectedEstablishments,
    selectedMeals,
    selectedCuisines,
    selectedOrigins,
    selectedDishes,
    selectedPriceTiers,
    minRating,
    onlyOpenNow,
    selectedDietary,
    selectedGreatFor,
    selectedFeatures,
    sortBy,
  ]);

  // Always reset to Page 1 whenever filters, search, or sorting change
  useEffect(() => {
    setCurrentPage(1);
  }, [
    query,
    selectedLocations,
    activeCollection,
    selectedEstablishments,
    selectedMeals,
    selectedCuisines,
    selectedOrigins,
    selectedDishes,
    selectedPriceTiers,
    minRating,
    onlyOpenNow,
    selectedDietary,
    selectedGreatFor,
    selectedFeatures,
    sortBy,
  ]);

  const totalResults = filteredAndSortedRestaurants.length;
  const totalPages = Math.max(
    1,
    Math.ceil(totalResults / RESTAURANTS_PAGE_SIZE)
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIdx = (safeCurrentPage - 1) * RESTAURANTS_PAGE_SIZE;
  const endIdx = Math.min(startIdx + RESTAURANTS_PAGE_SIZE, totalResults);
  const pageItems = filteredAndSortedRestaurants.slice(
    startIdx,
    startIdx + RESTAURANTS_PAGE_SIZE
  );

  const toggleItem = <T,>(
    setter: React.Dispatch<React.SetStateAction<T[]>>,
    value: T
  ) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const resetAllFilters = (keepCityScope = isLusakaView || isLivingstoneView) => {
    setQuery('');
    setSelectedLocations(
      isLusakaView ? ['Lusaka'] : isLivingstoneView ? ['Livingstone'] : []
    );
    setSelectedEstablishments([]);
    setSelectedMeals([]);
    setSelectedCuisines([]);
    setSelectedOrigins([]);
    setSelectedDishes([]);
    setSelectedPriceTiers([]);
    setMinRating(null);
    setOnlyOpenNow(false);
    setSelectedDietary([]);
    setSelectedGreatFor([]);
    setSelectedFeatures([]);
    setActiveCollection(null);
    setSortBy('price-available-most-reviewed');
    setCurrentPage(1);
  };

  const scrollToResults = () => {
    window.setTimeout(() => {
      listingsResultsRef.current?.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }, 40);
  };

  const renderCheckboxGroup = <T extends string>(
    title: string,
    idPrefix: string,
    options: readonly T[],
    selected: T[],
    onToggle: (val: T) => void,
    onClear: () => void,
    optionsConfig?: {
      limit?: number;
      showAll?: boolean;
      onToggleShowAll?: () => void;
    }
  ) => {
    const limit = optionsConfig?.limit;
    const isExpanded = optionsConfig?.showAll ?? true;
    const visibleOptions =
      limit && !isExpanded ? options.slice(0, limit) : options;

    return (
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#002B11]">
            {title}
          </h4>
          {selected.length > 0 && (
            <button
              type="button"
              onClick={onClear}
              className="text-[11px] font-semibold text-[#00AA6C] hover:underline cursor-pointer shrink-0"
            >
              Reset
            </button>
          )}
        </div>
        <div className="space-y-2">
          {visibleOptions.map((opt) => (
            <label
              key={`${idPrefix}-${title}-${opt}`}
              className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#002B11]/85 cursor-pointer select-none hover:text-[#002B11]"
            >
              <input
                type="checkbox"
                checked={selected.includes(opt)}
                onChange={() => onToggle(opt)}
                className="w-4 h-4 rounded border-black/25 accent-[#00AA6C] cursor-pointer shrink-0"
              />
              <span>{opt}</span>
            </label>
          ))}
        </div>
        {limit && options.length > limit && optionsConfig?.onToggleShowAll && (
          <button
            type="button"
            onClick={optionsConfig.onToggleShowAll}
            className="text-xs font-bold text-[#00AA6C] hover:text-[#002B11] underline underline-offset-2 cursor-pointer pt-0.5"
          >
            {isExpanded ? 'Show fewer' : `Show All (${options.length})`}
          </button>
        )}
      </div>
    );
  };

  const renderFilterSections = (idPrefix: string) => (
    <div className="space-y-5">
      <div className="flex items-center justify-between pb-3 border-b border-black/[0.08]">
        <h3 className="text-sm font-display font-extrabold text-[#002B11]">
          Filters
          {activeFilterCount > 0 && (
            <span className="ml-1.5 text-xs font-mono text-[#00AA6C] tabular-nums">
              ({activeFilterCount})
            </span>
          )}
        </h3>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={() => resetAllFilters(isLusakaView || isLivingstoneView)}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#00AA6C] hover:text-[#002B11] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Reset
          </button>
        )}
      </div>

      {/* H. Opening Status */}
      <div className="space-y-2.5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#002B11]">
          Opening Status
        </h4>
        <label className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#002B11]/85 cursor-pointer select-none hover:text-[#002B11]">
          <input
            type="checkbox"
            checked={onlyOpenNow}
            onChange={(e) => setOnlyOpenNow(e.target.checked)}
            className="w-4 h-4 rounded border-black/25 accent-[#00AA6C] cursor-pointer"
          />
          <span className="inline-flex items-center gap-1.5">
            <Clock className="w-3.5 h-3.5 text-[#00AA6C]" />
            Open Now (CAT)
          </span>
        </label>
      </div>

      <div className="border-t border-black/[0.08]" />

      {/* A. Establishment Type */}
      {renderCheckboxGroup(
        'Establishment Type',
        idPrefix,
        ESTABLISHMENT_TYPES,
        selectedEstablishments,
        (val) => toggleItem(setSelectedEstablishments, val),
        () => setSelectedEstablishments([])
      )}

      <div className="border-t border-black/[0.08]" />

      {/* B. Meal Type */}
      {renderCheckboxGroup(
        'Meal Type',
        idPrefix,
        MEAL_TYPES,
        selectedMeals,
        (val) => toggleItem(setSelectedMeals, val),
        () => setSelectedMeals([])
      )}

      <div className="border-t border-black/[0.08]" />

      {/* C. Cuisine Categories */}
      {renderCheckboxGroup(
        'Cuisine Categories',
        idPrefix,
        RESTAURANT_CUISINE_FILTERS,
        selectedCuisines,
        (val) => toggleItem(setSelectedCuisines, val),
        () => setSelectedCuisines([]),
        {
          limit: 8,
          showAll: showAllCuisines,
          onToggleShowAll: () => setShowAllCuisines((v) => !v),
        }
      )}

      <div className="border-t border-black/[0.08]" />

      {/* D. Restaurant Type / Country of Cuisine (Strictly Separate from Cuisine Categories) */}
      {renderCheckboxGroup(
        'Restaurant Type / Country of Cuisine',
        idPrefix,
        CUISINE_ORIGIN_OPTIONS,
        selectedOrigins,
        (val) => toggleItem(setSelectedOrigins, val),
        () => setSelectedOrigins([]),
        {
          limit: 8,
          showAll: showAllOrigins,
          onToggleShowAll: () => setShowAllOrigins((v) => !v),
        }
      )}

      <div className="border-t border-black/[0.08]" />

      {/* E. Dishes */}
      {renderCheckboxGroup(
        'Dishes',
        idPrefix,
        DISH_FILTERS,
        selectedDishes,
        (val) => toggleItem(setSelectedDishes, val),
        () => setSelectedDishes([]),
        {
          limit: 7,
          showAll: showAllDishes,
          onToggleShowAll: () => setShowAllDishes((v) => !v),
        }
      )}

      <div className="border-t border-black/[0.08]" />

      {/* F. Price */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#002B11]">
            Price
          </h4>
          {selectedPriceTiers.length > 0 && (
            <button
              type="button"
              onClick={() => setSelectedPriceTiers([])}
              className="text-[11px] font-semibold text-[#00AA6C] hover:underline cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
        <div className="space-y-2">
          {PRICE_TIER_FILTERS.map((opt) => (
            <label
              key={`${idPrefix}-price-tier-${opt.tier}`}
              className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#002B11]/85 cursor-pointer select-none hover:text-[#002B11]"
            >
              <input
                type="checkbox"
                checked={selectedPriceTiers.includes(opt.tier)}
                onChange={() => toggleItem(setSelectedPriceTiers, opt.tier)}
                className="w-4 h-4 rounded border-black/25 accent-[#00AA6C] cursor-pointer"
              />
              <span>
                {opt.tier}{' '}
                <span className="text-[#002B11]/55 font-semibold">
                  ({opt.symbol})
                </span>
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="border-t border-black/[0.08]" />

      {/* G. Traveler Rating */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#002B11]">
            Traveler Rating
          </h4>
          {minRating !== null && (
            <button
              type="button"
              onClick={() => setMinRating(null)}
              className="text-[11px] font-semibold text-[#00AA6C] hover:underline cursor-pointer"
            >
              Reset
            </button>
          )}
        </div>
        <div className="space-y-2">
          {RATING_THRESHOLDS.map((opt) => (
            <label
              key={`${idPrefix}-rating-${opt.value}`}
              className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#002B11]/85 cursor-pointer select-none hover:text-[#002B11]"
            >
              <input
                type="radio"
                name={`${idPrefix}-rating`}
                checked={minRating === opt.value}
                onChange={() => setMinRating(opt.value)}
                className="w-4 h-4 accent-[#00AA6C] cursor-pointer"
              />
              <span className="inline-flex items-center gap-2">
                <BubbleRating
                  rating={opt.value}
                  showNumeric={false}
                  size="sm"
                />
                <span>{opt.label}</span>
              </span>
            </label>
          ))}
        </div>
      </div>

      <div className="border-t border-black/[0.08]" />

      {/* I. Dietary Restrictions */}
      {renderCheckboxGroup(
        'Dietary Restrictions',
        idPrefix,
        DIETARY_OPTIONS,
        selectedDietary,
        (val) => toggleItem(setSelectedDietary, val),
        () => setSelectedDietary([])
      )}

      <div className="border-t border-black/[0.08]" />

      {/* J. Great For */}
      {renderCheckboxGroup(
        'Great For',
        idPrefix,
        GREAT_FOR_OPTIONS,
        selectedGreatFor,
        (val) => toggleItem(setSelectedGreatFor, val),
        () => setSelectedGreatFor([]),
        {
          limit: 5,
          showAll: showAllGreatFor,
          onToggleShowAll: () => setShowAllGreatFor((v) => !v),
        }
      )}

      <div className="border-t border-black/[0.08]" />

      {/* K. Features */}
      {renderCheckboxGroup(
        'Features',
        idPrefix,
        RESTAURANT_FEATURE_OPTIONS,
        selectedFeatures,
        (val) => toggleItem(setSelectedFeatures, val),
        () => setSelectedFeatures([]),
        {
          limit: 6,
          showAll: showAllFeatures,
          onToggleShowAll: () => setShowAllFeatures((v) => !v),
        }
      )}

      {/* Location in Zambia (when viewing outside single scope) */}
      {!isLusakaView && !isLivingstoneView && (
        <>
          <div className="border-t border-black/[0.08]" />
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase tracking-wider text-[#002B11]">
                Location in Zambia
              </h4>
              {selectedLocations.length > 0 && (
                <button
                  type="button"
                  onClick={() => setSelectedLocations([])}
                  className="text-[11px] font-semibold text-[#00AA6C] hover:underline cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
            <div className="space-y-2 max-h-52 overflow-y-auto thin-scrollbar pr-1">
              {RESTAURANT_LOCATION_FILTERS.map((loc) => (
                <label
                  key={`${idPrefix}-loc-${loc}`}
                  className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#002B11]/85 cursor-pointer select-none hover:text-[#002B11]"
                >
                  <input
                    type="checkbox"
                    checked={selectedLocations.includes(loc)}
                    onChange={() => toggleItem(setSelectedLocations, loc)}
                    className="w-4 h-4 rounded border-black/25 accent-[#00AA6C] cursor-pointer shrink-0"
                  />
                  <span>{loc}</span>
                </label>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );

  return (
    <div className="no-print bg-white min-h-screen">
      {/* Simplified Header & Controls */}
      <div className="border-b border-black/[0.08] bg-[#FAFAFA]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#002B11]/65"
          >
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1 hover:text-[#00AA6C] hover:underline underline-offset-2 cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#002B11]/40" />
            {activeSingleDestinationMeta ? (
              <>
                <button
                  type="button"
                  onClick={onBackToDestinations || onNavigateHome}
                  className="hover:text-[#00AA6C] hover:underline underline-offset-2 cursor-pointer"
                >
                  Best Restaurants in Zambia
                </button>
                <ChevronRight className="w-3.5 h-3.5 text-[#002B11]/40" />
                <span aria-current="page" className="font-semibold text-[#002B11]">
                  {activeSingleDestinationMeta.name}
                </span>
              </>
            ) : (
              <span aria-current="page" className="font-semibold text-[#002B11]">
                Best Restaurants in Zambia
              </span>
            )}
          </nav>

          <div className="space-y-1">
            <h1 className="text-2xl sm:text-4xl font-display font-extrabold text-[#002B11] tracking-tight">
              {activeSingleDestinationMeta
                ? `Restaurants in ${activeSingleDestinationMeta.name}`
                : 'Restaurants in Zambia'}
            </h1>
            {(!isLusakaView && !isLivingstoneView) || isLivingstoneView ? (
              <div className="flex flex-wrap items-center gap-2">
                {!isLusakaView && !isLivingstoneView && (
                  <h2 className="text-base sm:text-lg font-display font-bold text-[#002B11]/85">
                    Top restaurants
                  </h2>
                )}
                {isLivingstoneView && (
                  <button
                    type="button"
                    onClick={() => resetAllFilters(true)}
                    className="text-xs sm:text-sm font-bold text-[#00AA6C] hover:underline cursor-pointer"
                  >
                    See all
                  </button>
                )}
              </div>
            ) : null}
          </div>

          {/* Search, Filters & Map Action Bar */}
          <div className="flex flex-col md:flex-row gap-3">
            {!isLusakaView && !isLivingstoneView && (
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#002B11]/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    activeSingleDestinationMeta
                      ? `Search restaurants in ${activeSingleDestinationMeta.name}, cuisines, dishes, or neighborhoods...`
                      : 'Search restaurants, dishes, cuisines, or Lusaka / Livingstone...'
                  }
                  aria-label="Search restaurants"
                  className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white border border-black/15 text-sm text-[#002B11] placeholder:text-[#002B11]/45 focus:outline-none focus:ring-2 focus:ring-[#00AA6C]"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear restaurant search"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#002B11]/50 hover:text-[#002B11] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            )}

            <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 md:pb-0">
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(true)}
                className="lg:hidden inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-white border border-black/15 text-xs font-bold text-[#002B11] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#00AA6C]" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="font-mono text-[#00AA6C]">
                    ({activeFilterCount})
                  </span>
                )}
              </button>

              <button
                type="button"
                aria-expanded={isDesktopFiltersOpen}
                onClick={() => setIsDesktopFiltersOpen((v) => !v)}
                className={`hidden lg:inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isDesktopFiltersOpen
                    ? 'bg-[#002B11] text-white border-[#002B11]'
                    : 'bg-white text-[#002B11] border-black/15 hover:border-[#002B11]'
                }`}
              >
                <SlidersHorizontal
                  className={`w-3.5 h-3.5 ${
                    isDesktopFiltersOpen ? 'text-[#34E0A1]' : 'text-[#00AA6C]'
                  }`}
                />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span
                    className={`font-mono ${
                      isDesktopFiltersOpen ? 'text-[#34E0A1]' : 'text-[#00AA6C]'
                    }`}
                  >
                    ({activeFilterCount})
                  </span>
                )}
              </button>

              <button
                type="button"
                aria-pressed={viewMode === 'map'}
                onClick={() =>
                  setViewMode((v) => (v === 'list' ? 'map' : 'list'))
                }
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full border text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  viewMode === 'map'
                    ? 'bg-[#002B11] text-white border-[#002B11]'
                    : 'bg-white text-[#002B11] border-black/15 hover:border-[#002B11]'
                }`}
              >
                {viewMode === 'map' ? (
                  <>
                    <List className="w-3.5 h-3.5 text-[#34E0A1]" />
                    <span>List</span>
                  </>
                ) : (
                  <>
                    <MapIcon className="w-3.5 h-3.5 text-[#00AA6C]" />
                    <span>Map</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => setOnlyOpenNow((v) => !v)}
                aria-pressed={onlyOpenNow}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-full border text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  onlyOpenNow
                    ? 'bg-[#002B11] text-white border-[#002B11]'
                    : 'bg-white text-[#002B11] border-black/15 hover:border-[#00AA6C]'
                }`}
              >
                <Clock
                  className={`w-3.5 h-3.5 ${
                    onlyOpenNow ? 'text-[#34E0A1]' : 'text-[#00AA6C]'
                  }`}
                />
                <span>Open Now</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Filter + Listing Results Workspace */}
      <div
        ref={listingsResultsRef}
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16"
      >
        <div className="flex items-start gap-8">
          {/* Desktop Left Filter Sidebar */}
          {isDesktopFiltersOpen && (
            <aside
              aria-label="Restaurant filters"
              className="hidden lg:block w-[285px] shrink-0 rounded-2xl border border-black/[0.08] bg-white p-5 sticky top-20 max-h-[calc(100vh-6rem)] overflow-y-auto thin-scrollbar"
            >
              {renderFilterSections('desktop')}
            </aside>
          )}

          {/* Right Results Column */}
          <div className="flex-1 min-w-0 space-y-5">
            {/* Results Count + Sort Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-black/[0.08]">
              <div className="space-y-1">
                <div className="text-sm font-semibold text-[#002B11] tabular-nums">
                  {totalResults === 0 ? (
                    activeSingleDestinationMeta ? (
                      <>
                        0 matching restaurants in {activeSingleDestinationMeta.name}
                      </>
                    ) : (
                      '0 restaurants found'
                    )
                  ) : (
                    <>
                      Showing {startIdx + 1}–{endIdx} of {totalResults}{' '}
                      {totalResults === 1 ? 'restaurant' : 'restaurants'} in{' '}
                      {activeSingleDestinationMeta
                        ? activeSingleDestinationMeta.name
                        : 'Zambia'}
                    </>
                  )}
                </div>

                {activeCollectionMeta && (
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#00AA6C]">
                    <span>Collection: {activeCollectionMeta.title}</span>
                    <button
                      type="button"
                      onClick={() => setActiveCollection(null)}
                      className="text-[#002B11] hover:text-[#00AA6C] underline cursor-pointer"
                    >
                      Show all Lusaka restaurants
                    </button>
                  </div>
                )}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <ArrowUpDown className="w-4 h-4 text-[#00AA6C]" />
                <label
                  htmlFor="restaurants-sort-select"
                  className="text-xs font-semibold text-[#002B11]/65"
                >
                  Sort:
                </label>
                <select
                  id="restaurants-sort-select"
                  value={sortBy}
                  onChange={(e) =>
                    setSortBy(e.target.value as RestaurantsSortOption)
                  }
                  className="px-3.5 py-2 rounded-full bg-[#F2F2F2] border border-black/10 text-xs font-bold text-[#002B11] focus:outline-none focus:ring-2 focus:ring-[#00AA6C] cursor-pointer"
                >
                  {SORT_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {viewMode === 'map' ? (
              <RestaurantsMapView
                restaurants={filteredAndSortedRestaurants}
                favouriteIds={favouriteIds}
                onToggleFavourite={onToggleFavourite}
                onSelectRestaurant={onSelectRestaurant}
                onSwitchToList={() => setViewMode('list')}
              />
            ) : pageItems.length === 0 ? (
              <div className="py-16 px-6 text-center rounded-2xl bg-[#F6F8F7] border border-black/[0.07]">
                <Utensils className="w-9 h-9 text-[#00AA6C] mx-auto mb-3" />
                <h2 className="text-lg font-display font-bold text-[#002B11]">
                  No restaurants match your current filters
                </h2>
                <p className="mt-1.5 text-sm text-[#002B11]/65 max-w-md mx-auto">
                  Try clearing one of your establishment, cuisine, culinary origin, dish, price, or feature filters.
                </p>
                <button
                  type="button"
                  onClick={() => resetAllFilters(isLusakaView || isLivingstoneView)}
                  className="mt-5 px-5 py-2.5 rounded-full bg-[#002B11] text-white text-xs font-bold hover:bg-[#003D18] transition-colors cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="space-y-4">


                {pageItems.map((restaurant, idx) => (
                  <RestaurantListingRowCard
                    key={restaurant.id}
                    restaurant={restaurant}
                    displayNumber={startIdx + idx + 1}
                    isFavourite={favouriteIds.has(restaurant.id)}
                    onToggleFavourite={onToggleFavourite}
                    onSelect={onSelectRestaurant}
                  />
                ))}
              </div>
            )}

            {/* Pagination */}
            {viewMode === 'list' && (totalPages > 1 || (isLivingstoneView && totalResults > 0)) && (
              <div className="pt-4 flex items-center justify-center">
                <CompactPagination
                  currentPage={safeCurrentPage}
                  totalPages={totalPages}
                  onPageChange={(page) => {
                    setCurrentPage(page);
                    scrollToResults();
                  }}
                  ariaLabel="Restaurants pagination"
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Filters Modal */}
      {isMobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Filter restaurants"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsMobileFiltersOpen(false);
          }}
        >
          <div className="w-full max-w-sm bg-white h-full overflow-y-auto p-5 flex flex-col justify-between gap-6">
            <div>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-black/[0.08]">
                <span className="text-base font-display font-extrabold text-[#002B11]">
                  Filter Restaurants
                </span>
                <button
                  type="button"
                  onClick={() => setIsMobileFiltersOpen(false)}
                  aria-label="Close filters"
                  className="w-8 h-8 rounded-full bg-[#F2F2F2] flex items-center justify-center text-[#002B11]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {renderFilterSections('mobile')}
            </div>

            <button
              type="button"
              onClick={() => setIsMobileFiltersOpen(false)}
              className="w-full py-3 rounded-full bg-[#002B11] text-white text-sm font-bold cursor-pointer"
            >
              Show {totalResults} Restaurants
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
