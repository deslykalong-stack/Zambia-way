import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Award,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  Home,
  Info,
  MapPin,
  Minus,
  Plus,
  RotateCcw,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  ATTRACTION_LOCATION_FILTERS,
  ATTRACTION_TYPE_FILTERS,
  ATTRACTIONS_PAGE_SIZE,
  ATTRACTIONS_TOTAL_PAGES,
  ATTRACTIONS_TRAVELLER_REVIEWS,
  AttractionLocationFilterOption,
  AttractionTypeOption,
  ExperienceOption,
  GOOD_FOR_FILTERS,
  GoodForOption,
  HeaderCategoryPreset,
  LOADED_ATTRACTIONS,
  PAGE_2_TRAVELLER_REVIEWS,
  TOTAL_ATTRACTIONS_DIRECTORY_COUNT,
  TopAttractionEntry,
  TravellerReviewRecord,
  matchesAttractionLocationFilter,
} from '../data/topAttractionsData';
import { BookingCategory, SearchCriteria } from '../types/booking';
import {
  compareByHighestRated,
  compareByMostReviewed,
  compareByPriceAvailableAndMostReviewed,
  hasAvailablePrice,
} from '../utils/sorting';
import { BubbleRating } from './BubbleRating';
import { CompactPagination } from './CompactPagination';

export type TopThingsSortOption =
  | 'price-available-most-reviewed'
  | 'most-reviewed'
  | 'highest-rated'
  | 'traveller-favourites'
  | 'alpha-asc'
  | 'alpha-desc';

const SORT_LABELS: Record<TopThingsSortOption, string> = {
  'price-available-most-reviewed': 'price available + most reviewed',
  'most-reviewed': 'most reviewed',
  'highest-rated': 'highest rated',
  'traveller-favourites': 'recommended',
  'alpha-asc': 'A–Z',
  'alpha-desc': 'Z–A',
};

const HEADER_CATEGORY_OPTIONS: HeaderCategoryPreset[] = [
  'Attractions',
  'Nature & Parks',
  'Waterfalls & Geologic',
  'Museums & Heritage',
  'Art Galleries & Culture',
  'Shopping & Markets',
  'Tours & Adventure',
];

const RATING_THRESHOLDS: { value: number; label: string }[] = [
  { value: 5, label: '5 bubbles' },
  { value: 4, label: '4 bubbles & up' },
  { value: 3, label: '3 bubbles & up' },
  { value: 2, label: '2 bubbles & up' },
  { value: 1, label: '1 bubble & up' },
];

interface TopThingsToDoPageProps {
  initialCategory?: HeaderCategoryPreset;
  search: SearchCriteria;
  onUpdateSearch: (patch: Partial<SearchCriteria>) => void;
  favouriteIds: Set<string>;
  onToggleFavourite: (id: string) => void;
  onNavigateHome: () => void;
  onAddExperienceToTrip: (payload: {
    id: string;
    title: string;
    location: string;
    imageUrl: string;
    category: BookingCategory;
    price: number;
    quantity: number;
    unitLabel: string;
    selectedDate: string;
    optionName: string;
  }) => void;
}

const formatDisplayDate = (dateStr: string) => {
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

interface AttractionRowCardProps {
  attraction: TopAttractionEntry;
  displayNumber?: number;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
  onOpenModal: (attraction: TopAttractionEntry) => void;
}

const AttractionRowCard: React.FC<AttractionRowCardProps> = ({
  attraction,
  displayNumber,
  isFavourite,
  onToggleFavourite,
  onOpenModal,
}) => {
  const [photoIdx, setPhotoIdx] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);
  const swipeStartXRef = useRef<number | null>(null);
  const suppressNextClickRef = useRef<boolean>(false);

  const photos =
    attraction.galleryImages.length > 0
      ? attraction.galleryImages
      : [attraction.imageUrl];
  const currentSrc = photos[photoIdx] || attraction.imageUrl;

  const goPrevPhoto = () => {
    setImgFailed(false);
    setPhotoIdx((i) => (i - 1 + photos.length) % photos.length);
  };

  const goNextPhoto = () => {
    setImgFailed(false);
    setPhotoIdx((i) => (i + 1) % photos.length);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (photos.length <= 1) return;
    swipeStartXRef.current = e.clientX;
    suppressNextClickRef.current = false;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (swipeStartXRef.current === null || photos.length <= 1) return;
    const deltaX = e.clientX - swipeStartXRef.current;
    swipeStartXRef.current = null;
    if (Math.abs(deltaX) >= 36) {
      suppressNextClickRef.current = true;
      if (deltaX < 0) {
        goNextPhoto();
      } else {
        goPrevPhoto();
      }
    }
  };

  return (
    <article className="group bg-white rounded-2xl border border-black/[0.09] overflow-hidden flex flex-col md:flex-row transition-shadow duration-200 hover:shadow-md">
      {/* Left: Swipeable Photograph Gallery + Pagination Dots + Heart Favourite */}
      <div
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          swipeStartXRef.current = null;
        }}
        className="relative w-full md:w-[290px] lg:w-[320px] shrink-0 aspect-[4/3] bg-[#E9EFEA] overflow-hidden touch-pan-y select-none"
      >
        <button
          type="button"
          onClick={() => {
            if (suppressNextClickRef.current) {
              suppressNextClickRef.current = false;
              return;
            }
            onOpenModal(attraction);
          }}
          className="block w-full h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C]"
          aria-label={`View gallery and details for ${attraction.name}`}
        >
          {!imgFailed && currentSrc ? (
            <img
              src={currentSrc}
              alt={
                attraction.location
                  ? `${attraction.name} in ${attraction.location}`
                  : attraction.name
              }
              referrerPolicy="no-referrer"
              draggable={false}
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-[#E4ECE6] text-[#002B11] p-4 text-center">
              <MapPin className="w-7 h-7 text-[#00AA6C]" />
              <span className="mt-1.5 text-xs font-semibold">{attraction.name}</span>
              <span className="mt-0.5 text-[11px] font-semibold text-[#00AA6C]">
                Zambia Attraction Collection
              </span>
            </div>
          )}
        </button>

        {/* Heart Favourites Button */}
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavourite(attraction.id);
          }}
          aria-pressed={isFavourite}
          aria-label={
            isFavourite
              ? `Remove ${attraction.name} from favourites`
              : `Save ${attraction.name} to favourites`
          }
          className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34E0A1] ${
            isFavourite
              ? 'bg-[#002B11] text-[#34E0A1]'
              : 'bg-white/95 hover:bg-white text-[#002B11]'
          }`}
        >
          <Heart className="w-4 h-4" fill={isFavourite ? 'currentColor' : 'none'} />
        </button>

        {/* Multi-photo gallery switcher & pagination dots */}
        {photos.length > 1 && (
          <>
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
            />
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goPrevPhoto();
              }}
              aria-label={`Previous photo of ${attraction.name}`}
              className="opacity-90 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 transition-opacity absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                goNextPhoto();
              }}
              aria-label={`Next photo of ${attraction.name}`}
              className="opacity-90 md:opacity-0 md:group-hover:opacity-100 focus:opacity-100 transition-opacity absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Pagination Dots */}
            <div
              className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-10"
              role="tablist"
              aria-label={`${attraction.name} gallery photos`}
            >
              {photos.map((_, idx) => (
                <button
                  key={`${attraction.id}-dot-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={idx === photoIdx}
                  aria-label={`Photo ${idx + 1} of ${photos.length} for ${attraction.name}`}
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

            <div className="absolute bottom-2.5 right-2.5 px-2 py-0.5 rounded-full bg-black/60 text-white text-[11px] font-mono tabular-nums pointer-events-none">
              {photoIdx + 1} / {photos.length}
            </div>
          </>
        )}
      </div>

      {/* Right: Ranking, Title, Green Rating Bubbles, Category, Description/Review, & Actions */}
      <div className="flex-1 min-w-0 p-5 flex flex-col justify-between gap-3">
        <div className="space-y-2">
          <div className="flex items-start justify-between gap-3">
            <button
              type="button"
              onClick={() => onOpenModal(attraction)}
              className="text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C] rounded-md"
            >
              <h2 className="text-lg sm:text-xl font-display font-extrabold text-[#002B11] leading-snug group-hover:text-[#00AA6C] transition-colors">
                <span className="tabular-nums mr-1.5">
                  {displayNumber ?? attraction.rank}.
                </span>
                {attraction.name}
              </h2>
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
            {typeof attraction.rating === 'number' &&
            typeof attraction.reviewCount === 'number' ? (
              <>
                <BubbleRating
                  rating={attraction.rating}
                  reviewCount={attraction.reviewCount}
                  size="md"
                />
                <span className="text-xs text-[#002B11]/60 tabular-nums">
                  {attraction.reviewCount.toLocaleString()}{' '}
                  {attraction.reviewCount === 1 ? 'review' : 'reviews'}
                </span>
              </>
            ) : (
              <span className="text-xs font-semibold text-[#002B11]/65">
                Not yet rated
              </span>
            )}
          </div>

          {/* Unboxed Metadata Line (Zero Pill Discipline) */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs font-medium text-[#002B11]/70">
            <span className="font-semibold text-[#002B11]">
              {attraction.categoryLabel}
            </span>
            {attraction.location && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
                  {attraction.location}
                </span>
              </>
            )}
            {attraction.verificationNote && (
              <>
                <span aria-hidden="true">·</span>
                <span className="text-[#002B11]/60">
                  {attraction.verificationNote}
                </span>
              </>
            )}
            {attraction.isTravellersChoice && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 font-semibold text-[#00AA6C]">
                  <Award className="w-3.5 h-3.5 shrink-0" />
                  Travellers&apos; Choice
                </span>
              </>
            )}
          </div>

          {attraction.shortDescription && (
            <p className="text-xs sm:text-sm text-[#002B11]/80 leading-relaxed">
              {attraction.shortDescription}
            </p>
          )}

          {attraction.featuredReview && (
            <div className="rounded-xl bg-[#F6F8F7] border border-black/[0.06] px-3.5 py-2.5 text-xs sm:text-[13px] text-[#002B11]/85 leading-relaxed">
              <span className="font-bold text-[#002B11]">
                {attraction.featuredReview.author}
              </span>
              <span aria-hidden="true" className="mx-1.5 text-[#002B11]/40">
                ·
              </span>
              <span>&ldquo;{attraction.featuredReview.excerpt}&rdquo;</span>
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3">
          {attraction.waysToExperience && attraction.waysToExperience.length > 0 ? (
            <button
              type="button"
              onClick={() => onOpenModal(attraction)}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#002B11] hover:text-[#00AA6C] underline underline-offset-4 cursor-pointer"
            >
              <span>See ways to experience</span>
              <span className="font-mono text-xs text-[#00AA6C] no-underline tabular-nums">
                ({attraction.waysToExperience.length}) · from $
                {Math.min(...attraction.waysToExperience.map((e) => e.price))}
              </span>
            </button>
          ) : typeof attraction.experienceCount === 'number' ? (
            <button
              type="button"
              onClick={() => onOpenModal(attraction)}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold text-[#002B11] hover:text-[#00AA6C] underline underline-offset-4 cursor-pointer"
            >
              <span>
                See ways to experience ({attraction.experienceCount})
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onOpenModal(attraction)}
              className="text-xs font-semibold text-[#002B11]/75 hover:text-[#00AA6C] underline underline-offset-4 cursor-pointer"
            >
              View photos &amp; visitor details
            </button>
          )}
        </div>
      </div>
    </article>
  );
};

const ReviewCard: React.FC<{ review: TravellerReviewRecord }> = ({ review }) => {
  const [expanded, setExpanded] = useState(false);
  const hasExtended = Boolean(
    review.extendedText && review.text && review.extendedText !== review.text
  );

  return (
    <article className="bg-white rounded-2xl border border-black/[0.08] p-5 flex flex-col justify-between gap-4">
      <div className="space-y-2.5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-sm font-display font-bold text-[#002B11]">
              {review.reviewerName}
            </div>
            {(review.location || typeof review.contributionsCount === 'number') && (
              <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs text-[#002B11]/60 tabular-nums">
                {review.location && <span>{review.location}</span>}
                {review.location && typeof review.contributionsCount === 'number' && (
                  <span aria-hidden="true">·</span>
                )}
                {typeof review.contributionsCount === 'number' && (
                  <span>
                    {review.contributionsCount.toLocaleString()}{' '}
                    {review.contributionsCount === 1 ? 'contribution' : 'contributions'}
                  </span>
                )}
              </div>
            )}
          </div>
          {typeof review.rating === 'number' && (
            <BubbleRating rating={review.rating} size="sm" />
          )}
        </div>

        {review.title && (
          <h3 className="text-sm sm:text-[15px] font-display font-bold text-[#002B11] leading-snug">
            &ldquo;{review.title}&rdquo;
          </h3>
        )}

        {review.text && (
          <p className="text-xs sm:text-sm text-[#002B11]/80 leading-relaxed">
            {expanded && review.extendedText ? review.extendedText : review.text}
          </p>
        )}

        {hasExtended && (
          <button
            type="button"
            onClick={() => setExpanded((v) => !v)}
            className="text-xs font-bold text-[#00AA6C] hover:text-[#002B11] underline underline-offset-2 cursor-pointer"
          >
            {expanded ? 'Read less' : 'Read more'}
          </button>
        )}
      </div>

      <div className="pt-3 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#002B11]/65">
        <span className="font-semibold text-[#002B11]">{review.attractionName}</span>
        {review.dateWritten && <span>Written {review.dateWritten}</span>}
      </div>
    </article>
  );
};

export const TopThingsToDoPage: React.FC<TopThingsToDoPageProps> = ({
  initialCategory = 'Attractions',
  search,
  onUpdateSearch,
  favouriteIds,
  onToggleFavourite,
  onNavigateHome,
  onAddExperienceToTrip,
}) => {
  // Header Controls
  const [headerCategory, setHeaderCategory] =
    useState<HeaderCategoryPreset>(initialCategory);
  const [sortBy, setSortBy] = useState<TopThingsSortOption>(
    'price-available-most-reviewed'
  );
  const [hasAppliedDates, setHasAppliedDates] = useState<boolean>(false);
  const [isDatePopoverOpen, setIsDatePopoverOpen] = useState<boolean>(false);
  const [isDesktopFiltersOpen, setIsDesktopFiltersOpen] = useState<boolean>(true);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState<boolean>(false);

  // Filter Panel States
  const [selectedTypes, setSelectedTypes] = useState<AttractionTypeOption[]>([]);
  const [selectedLocations, setSelectedLocations] = useState<
    AttractionLocationFilterOption[]
  >([]);
  const [onlyTravellersChoice, setOnlyTravellersChoice] = useState<boolean>(false);
  const [minRating, setMinRating] = useState<number | null>(null);
  const [selectedGoodFor, setSelectedGoodFor] = useState<GoodForOption[]>([]);

  // Pagination & Dedicated Details View
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [reviewScope, setReviewScope] = useState<'auto' | 'page1' | 'page2' | 'all'>('auto');
  const [activeDetailAttraction, setActiveDetailAttraction] =
    useState<TopAttractionEntry | null>(null);
  const [detailPhotoIdx, setDetailPhotoIdx] = useState<number>(0);
  const [detailExpQty, setDetailExpQty] = useState<number>(Math.max(1, search.guests));
  const [detailExpDate, setDetailExpDate] = useState<string>(search.checkIn);

  const datePopoverRef = useRef<HTMLDivElement | null>(null);
  const listingsTopRef = useRef<HTMLDivElement | null>(null);
  const detailSwipeStartXRef = useRef<number | null>(null);

  useEffect(() => {
    setHeaderCategory(initialCategory);
    setActiveDetailAttraction(null);
    setCurrentPage(1);
  }, [initialCategory]);

  useEffect(() => {
    if (!isDatePopoverOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (datePopoverRef.current && !datePopoverRef.current.contains(e.target as Node)) {
        setIsDatePopoverOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, [isDatePopoverOpen]);

  useEffect(() => {
    if (!activeDetailAttraction) return;
    setDetailPhotoIdx(0);
    setDetailExpQty(Math.max(1, search.guests));
    setDetailExpDate(search.checkIn);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeDetailAttraction, search.guests, search.checkIn]);

  const activeFilterCount =
    (headerCategory !== 'Attractions' ? 1 : 0) +
    selectedTypes.length +
    selectedLocations.length +
    (onlyTravellersChoice ? 1 : 0) +
    (minRating !== null ? 1 : 0) +
    selectedGoodFor.length;

  const hasActiveFilters = activeFilterCount > 0;

  const filteredAndSortedAttractions = useMemo(() => {
    const filtered = LOADED_ATTRACTIONS.filter((item) => {
      if (
        headerCategory !== 'Attractions' &&
        !item.headerCategories.includes(headerCategory)
      ) {
        return false;
      }
      if (
        selectedTypes.length > 0 &&
        !selectedTypes.some((type) => item.attractionTypes.includes(type))
      ) {
        return false;
      }
      if (
        selectedLocations.length > 0 &&
        !selectedLocations.some((loc) => matchesAttractionLocationFilter(item, loc))
      ) {
        return false;
      }
      if (onlyTravellersChoice && !item.isTravellersChoice) {
        return false;
      }
      if (minRating !== null) {
        if (typeof item.rating !== 'number') return false;
        if (minRating === 5 && item.rating < 5) return false;
        if (minRating < 5 && item.rating < minRating) return false;
      }
      if (
        selectedGoodFor.length > 0 &&
        !selectedGoodFor.some((gf) => item.goodFor.includes(gf))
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
            Array.isArray(item.waysToExperience) &&
            item.waysToExperience.some((exp) => hasAvailablePrice(exp.price))
        )
      );
    } else if (sortBy === 'most-reviewed') {
      sorted.sort(compareByMostReviewed);
    } else if (sortBy === 'highest-rated') {
      sorted.sort(compareByHighestRated);
    } else if (sortBy === 'traveller-favourites') {
      sorted.sort((a, b) => a.rank - b.rank);
    } else if (sortBy === 'alpha-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'alpha-desc') {
      sorted.sort((a, b) => b.name.localeCompare(a.name));
    }

    return sorted;
  }, [
    headerCategory,
    selectedTypes,
    selectedLocations,
    onlyTravellersChoice,
    minRating,
    selectedGoodFor,
    sortBy,
  ]);

  // Reset to page 1 when filters or sorting change
  useEffect(() => {
    setCurrentPage(1);
  }, [
    headerCategory,
    selectedTypes,
    selectedLocations,
    onlyTravellersChoice,
    minRating,
    selectedGoodFor,
    sortBy,
  ]);

  // Result totals & pagination math
  const effectiveTotalResults = hasActiveFilters
    ? filteredAndSortedAttractions.length
    : TOTAL_ATTRACTIONS_DIRECTORY_COUNT;

  const totalPages = hasActiveFilters
    ? Math.max(1, Math.ceil(filteredAndSortedAttractions.length / ATTRACTIONS_PAGE_SIZE))
    : ATTRACTIONS_TOTAL_PAGES;

  const safeCurrentPage = Math.min(currentPage, totalPages);
  const startIndex = (safeCurrentPage - 1) * ATTRACTIONS_PAGE_SIZE;
  const endIndex = Math.min(
    startIndex + ATTRACTIONS_PAGE_SIZE,
    effectiveTotalResults
  );

  const pageItems = filteredAndSortedAttractions.slice(
    startIndex,
    startIndex + ATTRACTIONS_PAGE_SIZE
  );

  const goToPage = (page: number) => {
    const clamped = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(clamped);
    window.setTimeout(() => {
      listingsTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const resetAllFilters = () => {
    setHeaderCategory('Attractions');
    setSelectedTypes([]);
    setSelectedLocations([]);
    setOnlyTravellersChoice(false);
    setMinRating(null);
    setSelectedGoodFor([]);
  };

  const toggleType = (type: AttractionTypeOption) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const toggleLocation = (location: AttractionLocationFilterOption) => {
    setSelectedLocations((prev) =>
      prev.includes(location)
        ? prev.filter((l) => l !== location)
        : [...prev, location]
    );
  };

  const toggleGoodFor = (option: GoodForOption) => {
    setSelectedGoodFor((prev) =>
      prev.includes(option) ? prev.filter((g) => g !== option) : [...prev, option]
    );
  };

  const renderFilterSections = (idPrefix: string) => (
    <div className="space-y-6">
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
            onClick={resetAllFilters}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#00AA6C] hover:text-[#002B11] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            Clear all
          </button>
        )}
      </div>

      {/* Types of Attractions */}
      <div className="space-y-2.5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#002B11]">
          Types of Attractions
        </h4>
        <div className="space-y-2">
          {ATTRACTION_TYPE_FILTERS.map((type) => {
            const checked = selectedTypes.includes(type);
            return (
              <label
                key={`${idPrefix}-type-${type}`}
                className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#002B11]/85 cursor-pointer select-none hover:text-[#002B11]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleType(type)}
                  className="w-4 h-4 rounded border-black/25 accent-[#00AA6C] cursor-pointer"
                />
                <span>{type}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="border-t border-black/[0.08]" />

      {/* Awards */}
      <div className="space-y-2.5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#002B11]">
          Awards
        </h4>
        <label className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#002B11]/85 cursor-pointer select-none hover:text-[#002B11]">
          <input
            type="checkbox"
            checked={onlyTravellersChoice}
            onChange={(e) => setOnlyTravellersChoice(e.target.checked)}
            className="w-4 h-4 rounded border-black/25 accent-[#00AA6C] cursor-pointer"
          />
          <span className="inline-flex items-center gap-1.5">
            <Award className="w-3.5 h-3.5 text-[#00AA6C]" />
            Travellers&apos; Choice
          </span>
        </label>
      </div>

      <div className="border-t border-black/[0.08]" />

      {/* Traveller Rating */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#002B11]">
            Traveller Rating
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
          {RATING_THRESHOLDS.map((opt) => {
            const active = minRating === opt.value;
            return (
              <label
                key={`${idPrefix}-rating-${opt.value}`}
                className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#002B11]/85 cursor-pointer select-none hover:text-[#002B11]"
              >
                <input
                  type="radio"
                  name={`${idPrefix}-rating-filter`}
                  checked={active}
                  onChange={() => setMinRating(opt.value)}
                  className="w-4 h-4 accent-[#00AA6C] cursor-pointer"
                />
                <span className="inline-flex items-center gap-2">
                  <BubbleRating rating={opt.value} showNumeric={false} size="sm" />
                  <span>{opt.label}</span>
                </span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="border-t border-black/[0.08]" />

      {/* Location */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-bold uppercase tracking-wider text-[#002B11]">
            Location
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
        <div className="space-y-2">
          {ATTRACTION_LOCATION_FILTERS.map((loc) => {
            const checked = selectedLocations.includes(loc);
            return (
              <label
                key={`${idPrefix}-location-${loc}`}
                className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#002B11]/85 cursor-pointer select-none hover:text-[#002B11]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleLocation(loc)}
                  className="w-4 h-4 rounded border-black/25 accent-[#00AA6C] cursor-pointer"
                />
                <span>{loc}</span>
              </label>
            );
          })}
        </div>
      </div>

      <div className="border-t border-black/[0.08]" />

      {/* Good for */}
      <div className="space-y-2.5">
        <h4 className="text-xs font-bold uppercase tracking-wider text-[#002B11]">
          Good for
        </h4>
        <div className="space-y-2">
          {GOOD_FOR_FILTERS.map((gf) => {
            const checked = selectedGoodFor.includes(gf);
            return (
              <label
                key={`${idPrefix}-goodfor-${gf}`}
                className="flex items-center gap-2.5 text-xs sm:text-[13px] text-[#002B11]/85 cursor-pointer select-none hover:text-[#002B11]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleGoodFor(gf)}
                  className="w-4 h-4 rounded border-black/25 accent-[#00AA6C] cursor-pointer"
                />
                <span>{gf}</span>
              </label>
            );
          })}
        </div>
      </div>
    </div>
  );

  // Dedicated Attraction Details Page View
  if (activeDetailAttraction) {
    const activeDetailIndex = filteredAndSortedAttractions.findIndex(
      (item) => item.id === activeDetailAttraction.id
    );
    const activeDetailRank =
      activeDetailIndex >= 0
        ? activeDetailIndex + 1
        : activeDetailAttraction.rank;
    const detailPhotos =
      activeDetailAttraction.galleryImages.length > 0
        ? activeDetailAttraction.galleryImages
        : [activeDetailAttraction.imageUrl];
    const currentDetailPhoto =
      detailPhotos[detailPhotoIdx] || activeDetailAttraction.imageUrl;
    const detailFav = favouriteIds.has(activeDetailAttraction.id);
    const matchedReviews = [
      ...ATTRACTIONS_TRAVELLER_REVIEWS,
      ...PAGE_2_TRAVELLER_REVIEWS,
    ].filter(
      (rev) =>
        rev.attractionName.toLowerCase() ===
        activeDetailAttraction.name.toLowerCase()
    );

    return (
      <div className="no-print bg-white min-h-screen">
        {/* Top Breadcrumb & Back Bar */}
        <div className="border-b border-black/[0.08] bg-[#FAFAFA]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-5 space-y-4">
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
              <button
                type="button"
                onClick={() => setActiveDetailAttraction(null)}
                className="hover:text-[#00AA6C] hover:underline underline-offset-2 cursor-pointer"
              >
                Things to Do
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#002B11]/40" />
              <button
                type="button"
                onClick={() => setActiveDetailAttraction(null)}
                className="hover:text-[#00AA6C] hover:underline underline-offset-2 cursor-pointer"
              >
                Attractions
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#002B11]/40" />
              <span className="font-semibold text-[#002B11] truncate max-w-xs sm:max-w-md">
                {activeDetailAttraction.name}
              </span>
            </nav>

            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => setActiveDetailAttraction(null)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-black/15 hover:border-[#002B11] text-xs font-bold text-[#002B11] transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5 text-[#00AA6C]" />
                  Back to Attractions
                </button>

                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#00AA6C] pt-1">
                  <span className="tabular-nums">
                    #{activeDetailRank} of {effectiveTotalResults} in Zambia
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{activeDetailAttraction.categoryLabel}</span>
                  {activeDetailAttraction.isTravellersChoice && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1">
                        <Award className="w-3.5 h-3.5" />
                        Travellers&apos; Choice
                      </span>
                    </>
                  )}
                </div>

                <h1 className="text-2xl sm:text-4xl font-display font-extrabold text-[#002B11] tracking-tight [text-wrap:balance]">
                  {activeDetailAttraction.name}
                </h1>

                <div className="flex flex-wrap items-center gap-3">
                  {typeof activeDetailAttraction.rating === 'number' &&
                  typeof activeDetailAttraction.reviewCount === 'number' ? (
                    <>
                      <BubbleRating
                        rating={activeDetailAttraction.rating}
                        reviewCount={activeDetailAttraction.reviewCount}
                        size="md"
                      />
                      <span className="text-xs text-[#002B11]/60 tabular-nums">
                        {activeDetailAttraction.reviewCount.toLocaleString()}{' '}
                        {activeDetailAttraction.reviewCount === 1 ? 'review' : 'reviews'}
                      </span>
                    </>
                  ) : (
                    <span className="text-xs font-semibold text-[#002B11]/65">
                      Not yet rated
                    </span>
                  )}

                  {activeDetailAttraction.location && (
                    <>
                      <span aria-hidden="true" className="text-[#002B11]/30">
                        ·
                      </span>
                      <span className="text-xs font-medium text-[#002B11]/75 inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#00AA6C]" />
                        {activeDetailAttraction.location}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onToggleFavourite(activeDetailAttraction.id)}
                aria-pressed={detailFav}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs font-bold transition-colors cursor-pointer ${
                  detailFav
                    ? 'bg-[#002B11] border-[#002B11] text-[#34E0A1]'
                    : 'bg-white border-black/15 text-[#002B11] hover:border-[#002B11]'
                }`}
              >
                <Heart className="w-4 h-4" fill={detailFav ? 'currentColor' : 'none'} />
                <span>{detailFav ? 'Saved to Favourites' : 'Save Attraction'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Details Page Main Body */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
          {/* Interactive Photo Gallery */}
          <div className="space-y-3">
            <div
              onPointerDown={(e) => {
                if (detailPhotos.length <= 1) return;
                detailSwipeStartXRef.current = e.clientX;
              }}
              onPointerUp={(e) => {
                if (detailSwipeStartXRef.current === null || detailPhotos.length <= 1) return;
                const deltaX = e.clientX - detailSwipeStartXRef.current;
                detailSwipeStartXRef.current = null;
                if (Math.abs(deltaX) >= 36) {
                  setDetailPhotoIdx((idx) =>
                    deltaX < 0
                      ? (idx + 1) % detailPhotos.length
                      : (idx - 1 + detailPhotos.length) % detailPhotos.length
                  );
                }
              }}
              className="relative aspect-[16/9] max-h-[520px] w-full rounded-2xl overflow-hidden bg-[#002B11] touch-pan-y select-none"
            >
              {currentDetailPhoto ? (
                <img
                  src={currentDetailPhoto}
                  alt={`${activeDetailAttraction.name} view ${detailPhotoIdx + 1}`}
                  referrerPolicy="no-referrer"
                  draggable={false}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-[#E4ECE6] text-[#002B11] p-6 text-center">
                  <MapPin className="w-10 h-10 text-[#00AA6C]" />
                  <span className="mt-2 text-base font-display font-bold">
                    {activeDetailAttraction.name}
                  </span>
                  <span className="mt-1 text-xs text-[#002B11]/65">
                    Neutral placeholder · Verified photo pending
                  </span>
                </div>
              )}

              {detailPhotos.length > 1 && (
                <>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/55 via-black/20 to-transparent"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setDetailPhotoIdx(
                        (idx) => (idx - 1 + detailPhotos.length) % detailPhotos.length
                      )
                    }
                    aria-label="Previous gallery photo"
                    className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDetailPhotoIdx((idx) => (idx + 1) % detailPhotos.length)
                    }
                    aria-label="Next gallery photo"
                    className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/55 hover:bg-black/75 text-white flex items-center justify-center cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>

                  <div className="absolute bottom-3.5 left-1/2 -translate-x-1/2 flex items-center gap-2 z-10">
                    {detailPhotos.map((_, idx) => (
                      <button
                        key={`detail-dot-${idx}`}
                        type="button"
                        aria-label={`Photo ${idx + 1} of ${detailPhotos.length}`}
                        onClick={() => setDetailPhotoIdx(idx)}
                        className={`h-2.5 rounded-full transition-all cursor-pointer ${
                          idx === detailPhotoIdx
                            ? 'w-6 bg-[#34E0A1]'
                            : 'w-2.5 bg-white/75 hover:bg-white'
                        }`}
                      />
                    ))}
                  </div>
                </>
              )}
            </div>

            {detailPhotos.length > 1 && (
              <div className="flex items-center gap-2.5 overflow-x-auto no-scrollbar">
                {detailPhotos.map((imgUrl, idx) => (
                  <button
                    key={`${activeDetailAttraction.id}-detail-thumb-${idx}`}
                    type="button"
                    onClick={() => setDetailPhotoIdx(idx)}
                    className={`w-24 h-16 rounded-xl overflow-hidden border-2 shrink-0 cursor-pointer transition-all ${
                      idx === detailPhotoIdx
                        ? 'border-[#00AA6C]'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={imgUrl}
                      alt={`${activeDetailAttraction.name} thumbnail ${idx + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* 2-Column Content: Overview + Reviews (Left) & Available Visitor Information (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-2 space-y-6">
              <div className="rounded-2xl border border-black/[0.08] bg-white p-6 space-y-3">
                <h2 className="text-lg font-display font-extrabold text-[#002B11]">
                  About {activeDetailAttraction.name}
                </h2>
                {activeDetailAttraction.shortDescription ? (
                  <p className="text-sm sm:text-base text-[#002B11]/85 leading-relaxed">
                    {activeDetailAttraction.shortDescription}
                  </p>
                ) : (
                  <p className="text-sm text-[#002B11]/65">
                    Listed under {activeDetailAttraction.categoryLabel} in Zambia Explore&apos;s verified directory.
                  </p>
                )}
              </div>

              {/* Reviews Section */}
              <div className="rounded-2xl border border-black/[0.08] bg-white p-6 space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-lg font-display font-extrabold text-[#002B11]">
                    Visitor Reviews
                  </h2>
                  {typeof activeDetailAttraction.reviewCount === 'number' ? (
                    <span className="text-xs font-semibold text-[#002B11]/60 tabular-nums">
                      {activeDetailAttraction.reviewCount.toLocaleString()} total{' '}
                      {activeDetailAttraction.reviewCount === 1 ? 'review' : 'reviews'}
                    </span>
                  ) : (
                    <span className="text-xs font-semibold text-[#002B11]/60">
                      Not yet rated
                    </span>
                  )}
                </div>

                {activeDetailAttraction.featuredReview && (
                  <div className="rounded-xl bg-[#F6F8F7] border border-black/[0.06] p-4 text-sm text-[#002B11]/85 leading-relaxed">
                    <div className="text-xs font-bold text-[#002B11] mb-1">
                      {activeDetailAttraction.featuredReview.author}
                    </div>
                    <p>&ldquo;{activeDetailAttraction.featuredReview.excerpt}&rdquo;</p>
                  </div>
                )}

                {matchedReviews.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {matchedReviews.map((rev) => (
                      <ReviewCard key={rev.id} review={rev} />
                    ))}
                  </div>
                ) : !activeDetailAttraction.featuredReview ? (
                  <p className="text-sm text-[#002B11]/65">
                    No individual visitor reviews are currently available for this listing.
                  </p>
                ) : null}
              </div>

              {/* Ways to Experience Booking Options (when pre-configured on Page 1) */}
              {activeDetailAttraction.waysToExperience &&
                activeDetailAttraction.waysToExperience.length > 0 && (
                  <div className="rounded-2xl border border-black/[0.08] bg-white p-6 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2 className="text-lg font-display font-extrabold text-[#002B11]">
                        Ways to Experience
                      </h2>
                      <div className="flex items-center gap-2">
                        <input
                          type="date"
                          value={detailExpDate}
                          onChange={(e) => setDetailExpDate(e.target.value)}
                          aria-label="Experience date"
                          className="px-2.5 py-1 rounded-lg border border-black/15 text-xs font-semibold text-[#002B11]"
                        />
                        <div className="inline-flex items-center gap-1 bg-[#F2F2F2] rounded-full px-1.5 py-0.5">
                          <button
                            type="button"
                            onClick={() => setDetailExpQty((q) => Math.max(1, q - 1))}
                            aria-label="Decrease travelers"
                            className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[#002B11] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="text-xs font-mono font-bold px-1.5 tabular-nums">
                            {detailExpQty}
                          </span>
                          <button
                            type="button"
                            onClick={() => setDetailExpQty((q) => Math.min(20, q + 1))}
                            aria-label="Increase travelers"
                            className="w-6 h-6 rounded-full bg-white flex items-center justify-center text-[#002B11] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {activeDetailAttraction.waysToExperience.map(
                        (exp: ExperienceOption) => (
                          <div
                            key={exp.id}
                            className="p-4 rounded-xl bg-[#F2F2F2]/80 border border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                          >
                            <div>
                              <div className="text-sm font-bold text-[#002B11]">
                                {exp.title}
                              </div>
                              <div className="text-xs text-[#002B11]/65 mt-0.5">
                                {exp.duration}
                              </div>
                            </div>
                            <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                              <div className="text-right">
                                <div className="text-sm font-display font-extrabold text-[#002B11] tabular-nums">
                                  ${(exp.price * detailExpQty).toLocaleString()}
                                </div>
                                <div className="text-[11px] text-[#002B11]/60 tabular-nums">
                                  ${exp.price} / {exp.unitLabel}
                                </div>
                              </div>
                              <button
                                type="button"
                                onClick={() => {
                                  onAddExperienceToTrip({
                                    id: activeDetailAttraction.id,
                                    title: exp.title,
                                    location: activeDetailAttraction.location ?? 'Zambia',
                                    imageUrl: activeDetailAttraction.imageUrl,
                                    category: exp.bookingCategory,
                                    price: exp.price,
                                    quantity: detailExpQty,
                                    unitLabel: exp.unitLabel,
                                    selectedDate: detailExpDate,
                                    optionName: activeDetailAttraction.name,
                                  });
                                }}
                                className="px-4 py-2 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                              >
                                Add to Trip Bill
                              </button>
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                )}
            </div>

            {/* Right Sidebar: Available Visitor Information */}
            <aside className="rounded-2xl border border-black/[0.08] bg-[#FAFAFA] p-6 space-y-4">
              <h2 className="text-base font-display font-extrabold text-[#002B11]">
                Available Visitor Information
              </h2>

              <dl className="space-y-3 text-xs sm:text-sm divide-y divide-black/[0.06]">
                <div className="pt-1 flex justify-between gap-3">
                  <dt className="text-[#002B11]/60 font-medium">Directory Rank</dt>
                  <dd className="font-bold text-[#002B11] tabular-nums">
                    #{activeDetailRank} of {effectiveTotalResults}
                  </dd>
                </div>

                <div className="pt-3 flex justify-between gap-3">
                  <dt className="text-[#002B11]/60 font-medium">Category</dt>
                  <dd className="font-semibold text-[#002B11] text-right">
                    {activeDetailAttraction.categoryLabel}
                  </dd>
                </div>

                <div className="pt-3 flex justify-between gap-3">
                  <dt className="text-[#002B11]/60 font-medium">Rating</dt>
                  <dd className="font-semibold text-[#002B11] text-right tabular-nums">
                    {typeof activeDetailAttraction.rating === 'number'
                      ? `${activeDetailAttraction.rating.toFixed(1)} / 5 (${activeDetailAttraction.reviewCount?.toLocaleString() ?? 0} ${activeDetailAttraction.reviewCount === 1 ? 'review' : 'reviews'})`
                      : 'Not yet rated'}
                  </dd>
                </div>

                {activeDetailAttraction.location ? (
                  <div className="pt-3 flex justify-between gap-3">
                    <dt className="text-[#002B11]/60 font-medium">Location</dt>
                    <dd className="font-semibold text-[#002B11] text-right">
                      {activeDetailAttraction.location}
                    </dd>
                  </div>
                ) : activeDetailAttraction.verificationNote ? (
                  <div className="pt-3 flex justify-between gap-3">
                    <dt className="text-[#002B11]/60 font-medium">Verification</dt>
                    <dd className="font-medium text-[#002B11]/75 text-right">
                      {activeDetailAttraction.verificationNote}
                    </dd>
                  </div>
                ) : null}

                {activeDetailAttraction.location && activeDetailAttraction.verificationNote && (
                  <div className="pt-3 flex justify-between gap-3">
                    <dt className="text-[#002B11]/60 font-medium">Verification</dt>
                    <dd className="font-medium text-[#002B11]/75 text-right">
                      {activeDetailAttraction.verificationNote}
                    </dd>
                  </div>
                )}

                {activeDetailAttraction.goodFor.length > 0 && (
                  <div className="pt-3 space-y-1">
                    <dt className="text-[#002B11]/60 font-medium">Suggested For</dt>
                    <dd className="text-[#002B11] font-medium">
                      {activeDetailAttraction.goodFor.join(' · ')}
                    </dd>
                  </div>
                )}

                {typeof activeDetailAttraction.experienceCount === 'number' && (
                  <div className="pt-3 flex justify-between gap-3">
                    <dt className="text-[#002B11]/60 font-medium">
                      Ways to Experience
                    </dt>
                    <dd className="font-semibold text-[#00AA6C] tabular-nums">
                      {activeDetailAttraction.experienceCount} listed
                    </dd>
                  </div>
                )}
              </dl>
            </aside>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="no-print bg-white min-h-screen">
      {/* Top Breadcrumb & Page Header */}
      <div className="border-b border-black/[0.08] bg-[#FAFAFA]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-4">
          {/* Breadcrumb: Home > Things to Do > Attractions */}
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-[#002B11]/65"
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
            <button
              type="button"
              onClick={onNavigateHome}
              className="hover:text-[#00AA6C] hover:underline underline-offset-2 cursor-pointer"
            >
              Things to Do
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#002B11]/40" />
            <span className="font-semibold text-[#002B11]">Attractions</span>
          </nav>

          {/* Page Title */}
          <div>
            <h1 className="text-2xl sm:text-4xl font-display font-extrabold text-[#002B11] tracking-tight [text-wrap:balance]">
              Top Things to Do in Zambia
            </h1>
          </div>

          {/* Controls Bar: Date Selection, Category Dropdown, Filters Button, Sort Dropdown */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Date selection (Enter dates) */}
            <div ref={datePopoverRef} className="relative">
              <button
                type="button"
                onClick={() => setIsDatePopoverOpen((v) => !v)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  hasAppliedDates
                    ? 'bg-[#34E0A1]/20 border-[#00AA6C] text-[#002B11]'
                    : 'bg-white border-black/15 text-[#002B11] hover:border-[#002B11]'
                }`}
              >
                <Calendar className="w-4 h-4 text-[#00AA6C]" />
                <span>
                  {hasAppliedDates
                    ? `${formatDisplayDate(search.checkIn)} – ${formatDisplayDate(search.checkOut)}`
                    : 'Enter dates'}
                </span>
              </button>

              {isDatePopoverOpen && (
                <div className="absolute left-0 mt-2 z-40 w-[290px] bg-white rounded-2xl shadow-xl border border-black/10 p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-display font-bold text-[#002B11]">
                      Select Visit Dates
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsDatePopoverOpen(false)}
                      aria-label="Close date selector"
                      className="text-[#002B11]/60 hover:text-[#002B11] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <label className="block">
                      <span className="block text-[11px] font-semibold text-[#002B11]/65 mb-1">
                        Check-in
                      </span>
                      <input
                        type="date"
                        value={search.checkIn}
                        onChange={(e) => {
                          const nextIn = e.target.value;
                          onUpdateSearch({
                            checkIn: nextIn,
                            checkOut:
                              nextIn >= search.checkOut ? nextIn : search.checkOut,
                          });
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-black/15 text-xs font-semibold text-[#002B11]"
                      />
                    </label>
                    <label className="block">
                      <span className="block text-[11px] font-semibold text-[#002B11]/65 mb-1">
                        Check-out
                      </span>
                      <input
                        type="date"
                        min={search.checkIn}
                        value={search.checkOut}
                        onChange={(e) => onUpdateSearch({ checkOut: e.target.value })}
                        className="w-full px-2.5 py-1.5 rounded-lg border border-black/15 text-xs font-semibold text-[#002B11]"
                      />
                    </label>
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        setHasAppliedDates(false);
                        setIsDatePopoverOpen(false);
                      }}
                      className="text-xs font-semibold text-[#002B11]/65 hover:text-[#002B11] cursor-pointer"
                    >
                      Clear dates
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setHasAppliedDates(true);
                        setIsDatePopoverOpen(false);
                      }}
                      className="px-4 py-1.5 rounded-full bg-[#002B11] text-white text-xs font-bold hover:bg-[#003D18] cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Category Dropdown (default: Attractions) */}
            <div className="relative">
              <label htmlFor="top-attractions-category" className="sr-only">
                Attraction category
              </label>
              <select
                id="top-attractions-category"
                value={headerCategory}
                onChange={(e) =>
                  setHeaderCategory(e.target.value as HeaderCategoryPreset)
                }
                className="appearance-none pl-4 pr-9 py-2.5 rounded-full bg-white border border-black/15 hover:border-[#002B11] text-xs sm:text-sm font-semibold text-[#002B11] focus:outline-none focus:ring-2 focus:ring-[#00AA6C] cursor-pointer"
              >
                {HEADER_CATEGORY_OPTIONS.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-[#002B11]/60 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
            </div>

            {/* Filters Toggle Button */}
            <button
              type="button"
              onClick={() => {
                if (window.innerWidth < 1024) {
                  setIsMobileFiltersOpen(true);
                } else {
                  setIsDesktopFiltersOpen((v) => !v);
                }
              }}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full border text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                activeFilterCount > 0
                  ? 'bg-[#002B11] border-[#002B11] text-white'
                  : 'bg-white border-black/15 text-[#002B11] hover:border-[#002B11]'
              }`}
            >
              <SlidersHorizontal
                className={`w-4 h-4 ${
                  activeFilterCount > 0 ? 'text-[#34E0A1]' : 'text-[#00AA6C]'
                }`}
              />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="font-mono text-xs text-[#34E0A1] tabular-nums">
                  ({activeFilterCount})
                </span>
              )}
            </button>

            {/* Sort Dropdown */}
            <div className="relative sm:ml-auto">
              <label htmlFor="top-attractions-sort" className="sr-only">
                Sort attractions
              </label>
              <select
                id="top-attractions-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as TopThingsSortOption)}
                className="appearance-none pl-4 pr-9 py-2.5 rounded-full bg-white border border-black/15 hover:border-[#002B11] text-xs sm:text-sm font-semibold text-[#002B11] focus:outline-none focus:ring-2 focus:ring-[#00AA6C] cursor-pointer"
              >
                <option value="price-available-most-reviewed">
                  Sort: Price Available + Most Reviewed
                </option>
                <option value="most-reviewed">Sort: Most Reviewed</option>
                <option value="highest-rated">Sort: Highest Rated</option>
                <option value="traveller-favourites">Sort: Recommended</option>
                <option value="alpha-asc">Sort: A–Z</option>
                <option value="alpha-desc">Sort: Z–A</option>
              </select>
              <ChevronDown className="w-4 h-4 text-[#002B11]/60 pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
            </div>
          </div>

          {/* Results Summary Line */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
            <p className="text-sm font-bold text-[#002B11] tabular-nums">
              {effectiveTotalResults.toLocaleString()}{' '}
              {effectiveTotalResults === 1 ? 'result' : 'results'} sorted by{' '}
              {SORT_LABELS[sortBy]}
            </p>
            {!hasActiveFilters && (
              <p className="text-xs text-[#002B11]/60 tabular-nums">
                Pages 1–{ATTRACTIONS_TOTAL_PAGES} loaded ({LOADED_ATTRACTIONS.length} unique listings) ·{' '}
                {TOTAL_ATTRACTIONS_DIRECTORY_COUNT} total in directory
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Content Area: Sidebar Filters + Listings + Pagination */}
      <div
        ref={listingsTopRef}
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="flex items-start gap-8">
          {/* Desktop Filter Sidebar */}
          {isDesktopFiltersOpen && (
            <aside
              aria-label="Attraction filters"
              className="hidden lg:block w-[260px] xl:w-[280px] shrink-0 sticky top-20 bg-white rounded-2xl border border-black/[0.08] p-5 max-h-[calc(100vh-6rem)] overflow-y-auto thin-scrollbar"
            >
              {renderFilterSections('desktop')}
            </aside>
          )}

          {/* Listings & Pagination Column */}
          <div className="flex-1 min-w-0 space-y-6">
            {filteredAndSortedAttractions.length === 0 ? (
              <div className="py-16 px-6 text-center rounded-2xl bg-[#F2F2F2]/75 border border-black/[0.08]">
                <h2 className="text-lg font-display font-bold text-[#002B11]">
                  No attractions match your selected filters
                </h2>
                <p className="mt-1.5 text-sm text-[#002B11]/65 max-w-md mx-auto">
                  Try clearing one or more attraction types, locations, rating thresholds, or good-for selections.
                </p>
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="mt-5 px-5 py-2.5 rounded-full bg-[#002B11] hover:bg-[#003D18] text-white text-xs font-bold cursor-pointer"
                >
                  Clear All Filters
                </button>
              </div>
            ) : pageItems.length > 0 ? (
              <div className="space-y-5">
                {pageItems.map((attraction, idx) => (
                  <AttractionRowCard
                    key={attraction.id}
                    attraction={attraction}
                    displayNumber={startIndex + idx + 1}
                    isFavourite={favouriteIds.has(attraction.id)}
                    onToggleFavourite={onToggleFavourite}
                    onOpenModal={setActiveDetailAttraction}
                  />
                ))}
              </div>
            ) : (
              /* Fallback when a page has no loaded entries */
              <div className="py-14 px-6 text-center rounded-2xl bg-[#F2F2F2]/75 border border-black/[0.08] space-y-4">
                <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#00AA6C]">
                  <Info className="w-4 h-4" />
                  <span>
                    Page {safeCurrentPage} of {totalPages}
                  </span>
                </div>
                <h2 className="text-xl font-display font-extrabold text-[#002B11] tabular-nums">
                  Attractions {startIndex + 1}–{endIndex} of {TOTAL_ATTRACTIONS_DIRECTORY_COUNT}
                </h2>
                <p className="text-sm text-[#002B11]/70 max-w-xl mx-auto leading-relaxed">
                  Only verified Zambian attractions from supplied batches are displayed here—no fictional entries are generated.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => goToPage(safeCurrentPage - 1)}
                    className="px-5 py-2.5 rounded-full bg-white border border-black/15 hover:border-[#002B11] text-xs font-bold text-[#002B11] cursor-pointer"
                  >
                    Previous Page
                  </button>
                  <button
                    type="button"
                    onClick={() => goToPage(totalPages)}
                    className="px-5 py-2.5 rounded-full bg-white border border-black/15 hover:border-[#002B11] text-xs font-bold text-[#002B11] cursor-pointer"
                  >
                    View Page {totalPages} ({(totalPages - 1) * ATTRACTIONS_PAGE_SIZE + 1}–{effectiveTotalResults})
                  </button>
                  <button
                    type="button"
                    onClick={() => goToPage(1)}
                    className="px-5 py-2.5 rounded-full bg-[#002B11] hover:bg-[#003D18] text-white text-xs font-bold cursor-pointer"
                  >
                    Back to Page 1 (1–30)
                  </button>
                </div>
              </div>
            )}

            {/* Prominent See More Button + Reference-Style Pagination */}
            {filteredAndSortedAttractions.length > 0 && (
              <div className="pt-4 border-t border-black/[0.08] flex flex-col items-center gap-5">
                {safeCurrentPage < totalPages && (
                  <button
                    type="button"
                    onClick={() => goToPage(safeCurrentPage + 1)}
                    className="px-8 py-3 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white font-display font-bold text-sm shadow-sm transition-colors cursor-pointer"
                  >
                    See More
                  </button>
                )}

                <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-xs sm:text-sm font-semibold text-[#002B11]/75 tabular-nums">
                    Showing results {startIndex + 1}–{endIndex} of{' '}
                    {effectiveTotalResults.toLocaleString()}
                  </p>

                  <CompactPagination
                    currentPage={safeCurrentPage}
                    totalPages={totalPages}
                    onPageChange={goToPage}
                    ariaLabel="Attractions pagination"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* SECTION 8: WHAT TRAVELERS ARE SAYING */}
      <section
        aria-labelledby="traveller-reviews-heading"
        className="bg-[#F2F2F2]/75 border-t border-black/[0.08] py-12"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <h2
                id="traveller-reviews-heading"
                className="text-2xl sm:text-3xl font-display font-extrabold text-[#002B11] tracking-tight"
              >
                What travelers are saying
              </h2>
              <p className="text-xs sm:text-sm text-[#002B11]/65 mt-1">
                Verified visitor notes matching ZambiaWay&apos;s attraction listings.
              </p>
            </div>

            <div
              className="inline-flex items-center gap-1 p-1 bg-white rounded-lg border border-black/[0.08] self-start sm:self-auto"
              role="group"
              aria-label="Filter reviews by attraction page"
            >
              {(
                [
                  {
                    id: 'auto',
                    label: `Current Page (${startIndex + 1}–${endIndex})`,
                  },
                  { id: 'page1', label: 'Page 1 (1–30)' },
                  { id: 'page2', label: 'Page 2 (31–60)' },
                  { id: 'all', label: 'All' },
                ] as const
              ).map((tab) => {
                const active = reviewScope === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setReviewScope(tab.id)}
                    className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#002B11] text-white'
                        : 'text-[#002B11]/70 hover:text-[#002B11]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {reviewScope === 'auto' && safeCurrentPage >= 3 ? (
            <div className="bg-white rounded-2xl border border-black/[0.08] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-sm font-display font-bold text-[#002B11]">
                  No individual visitor reviews imported for attractions {startIndex + 1}–{endIndex} yet
                </p>
                <p className="text-xs text-[#002B11]/65">
                  Browse verified visitor notes from Pages 1–2 using the tabs above.
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setReviewScope('page1')}
                  className="px-4 py-2 rounded-full border border-black/15 bg-white hover:border-[#002B11] text-xs font-bold text-[#002B11] cursor-pointer"
                >
                  View Page 1 Reviews
                </button>
                <button
                  type="button"
                  onClick={() => setReviewScope('page2')}
                  className="px-4 py-2 rounded-full bg-[#002B11] hover:bg-[#003D18] text-xs font-bold text-white cursor-pointer"
                >
                  View Page 2 Reviews
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {(reviewScope === 'all'
                ? [...PAGE_2_TRAVELLER_REVIEWS, ...ATTRACTIONS_TRAVELLER_REVIEWS]
                : reviewScope === 'page2' ||
                  (reviewScope === 'auto' && safeCurrentPage === 2)
                ? PAGE_2_TRAVELLER_REVIEWS
                : ATTRACTIONS_TRAVELLER_REVIEWS
              ).map((rev) => (
                <ReviewCard key={rev.id} review={rev} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Mobile Slide-Over Filters Drawer */}
      {isMobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-start lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Attraction filters"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsMobileFiltersOpen(false);
          }}
        >
          <div className="w-full max-w-xs bg-white h-full shadow-2xl flex flex-col">
            <div className="px-5 py-4 border-b border-black/[0.08] flex items-center justify-between">
              <span className="text-base font-display font-extrabold text-[#002B11]">
                Filter Attractions
              </span>
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="w-8 h-8 rounded-full bg-[#F2F2F2] flex items-center justify-center text-[#002B11] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto thin-scrollbar p-5">
              {renderFilterSections('mobile')}
            </div>
            <div className="p-4 border-t border-black/[0.08] bg-[#FAFAFA]">
              <button
                type="button"
                onClick={() => setIsMobileFiltersOpen(false)}
                className="w-full py-2.5 rounded-full bg-[#002B11] text-white text-xs font-bold cursor-pointer"
              >
                Show {effectiveTotalResults.toLocaleString()} Results
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
