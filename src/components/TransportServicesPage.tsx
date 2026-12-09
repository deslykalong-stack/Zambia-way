import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpDown,
  Award,
  Bus,
  Calendar,
  Car,
  CarFront,
  Check,
  CheckCircle2,
  ChevronRight,
  Compass,
  Heart,
  Home,
  Info,
  LayoutGrid,
  List,
  Map as MapIcon,
  MapPin,
  Minus,
  Mountain,
  Plane,
  PlaneLanding,
  PlaneTakeoff,
  Plus,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { TRANSPORT_SERVICES_LISTINGS } from '../data/catalog';
import {
  TRANSPORT_LOCATIONS,
  TRANSPORT_PROVIDERS_DATABASE,
  TRANSPORT_SIDEBAR_CATEGORIES,
  TRANSPORT_TOP_CATEGORIES,
  TRANSPORT_VEHICLE_TYPES,
  TransportLocationOption,
  TransportPriceFilter,
  TransportProviderRecord,
  TransportSidebarCategory,
  TransportTopCategory,
  TransportVehicleType,
} from '../data/transportData';
import { ListingCity, SearchCriteria, TripItem } from '../types/booking';
import {
  compareByHighestRated,
  compareByMostReviewed,
  compareByPriceAvailableAndMostReviewed,
  hasAvailablePrice,
} from '../utils/sorting';
import { BubbleRating } from './BubbleRating';
import { CompactPagination } from './CompactPagination';
import { IllustrativeTransportVisual } from './IllustrativeTransportVisual';
import { TransportMapView } from './TransportMapView';

type TransportSortOption =
  | 'price-available-most-reviewed'
  | 'most-reviewed'
  | 'highest-rated'
  | 'recommended'
  | 'az'
  | 'za'
  | 'location';

type DisplayMode = 'grid' | 'list' | 'map';

const PAGE_SIZE = 12;

const SORT_OPTIONS: { value: TransportSortOption; label: string }[] = [
  {
    value: 'price-available-most-reviewed',
    label: 'Price Available + Most Reviewed',
  },
  { value: 'most-reviewed', label: 'Most Reviewed' },
  { value: 'highest-rated', label: 'Highest Rated' },
  { value: 'recommended', label: 'Recommended' },
  { value: 'az', label: 'A–Z' },
  { value: 'za', label: 'Z–A' },
  { value: 'location', label: 'Location' },
];

const PRICE_OPTIONS: { value: TransportPriceFilter; label: string }[] = [
  { value: 'all', label: 'All Rates' },
  { value: 'under-60', label: 'Under $60' },
  { value: '60-to-120', label: '$60 – $120' },
  { value: 'over-120', label: '$120+' },
];

const TOP_CATEGORY_ICONS: Record<TransportTopCategory, React.ReactNode> = {
  all: <Compass className="w-4 h-4 shrink-0" />,
  'airport-transfers': <PlaneLanding className="w-4 h-4 shrink-0" />,
  'car-hire': <Car className="w-4 h-4 shrink-0" />,
  '4x4-safari': <Mountain className="w-4 h-4 shrink-0" />,
  'intercity-transfers': <Bus className="w-4 h-4 shrink-0" />,
  'domestic-flights': <Plane className="w-4 h-4 shrink-0" />,
  'air-charters': <PlaneTakeoff className="w-4 h-4 shrink-0" />,
  'chauffeur-services': <Award className="w-4 h-4 shrink-0" />,
  'taxi-ride-hailing': <CarFront className="w-4 h-4 shrink-0" />,
  'tours-transport': <MapPin className="w-4 h-4 shrink-0" />,
};

interface TransportServicesPageProps {
  search: SearchCriteria;
  favouriteIds: Set<string>;
  onToggleFavourite: (id: string) => void;
  onNavigateHome: () => void;
  onAddToTrip: (item: Omit<TripItem, 'cartItemId'>) => void;
}

const resolveTransportCity = (provider: TransportProviderRecord): ListingCity => {
  if (provider.locations.includes('Livingstone') && !provider.locations.includes('Lusaka')) {
    return 'Livingstone';
  }
  if (provider.locations.includes('Ndola')) return 'Ndola';
  if (provider.locations.includes('Kitwe')) return 'Kitwe';
  if (provider.locations.includes('Solwezi')) return 'Solwezi';
  if (provider.locations.includes('Kafue')) return 'Kafue';
  return 'Lusaka';
};

export const TransportServicesPage: React.FC<TransportServicesPageProps> = ({
  search,
  favouriteIds,
  onToggleFavourite,
  onNavigateHome,
  onAddToTrip,
}) => {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [topCategory, setTopCategory] = useState<TransportTopCategory>('all');
  const [selectedLocation, setSelectedLocation] =
    useState<TransportLocationOption>('All Zambia');
  const [selectedSidebarCategories, setSelectedSidebarCategories] = useState<
    TransportSidebarCategory[]
  >([]);
  const [onlyVerified, setOnlyVerified] = useState<boolean>(false);
  const [onlyRated, setOnlyRated] = useState<boolean>(false);
  const [priceFilter, setPriceFilter] = useState<TransportPriceFilter>('all');
  const [selectedVehicleTypes, setSelectedVehicleTypes] = useState<
    TransportVehicleType[]
  >([]);
  const [sortBy, setSortBy] = useState<TransportSortOption>(
    'price-available-most-reviewed'
  );
  const [displayMode, setDisplayMode] = useState<DisplayMode>('grid');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState<boolean>(false);
  const [selectedProviderId, setSelectedProviderId] = useState<string | null>(
    null
  );
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set());

  // Detail booking configurator state (used only for verified bookable listings)
  const [bookingDate, setBookingDate] = useState<string>(search.checkIn || '2026-12-10');
  const [tripDirection, setTripDirection] = useState<'one-way' | 'round-trip'>('one-way');
  const [selectedPackageId, setSelectedPackageId] = useState<string>('');
  const [bookingUnits, setBookingUnits] = useState<number>(1);

  const selectedProvider = useMemo(
    () =>
      selectedProviderId
        ? TRANSPORT_PROVIDERS_DATABASE.find((p) => p.id === selectedProviderId) ??
          null
        : null,
    [selectedProviderId]
  );

  const bookableListing = useMemo(() => {
    if (!selectedProvider?.bookableListingId) return null;
    return (
      TRANSPORT_SERVICES_LISTINGS.find(
        (item) => item.id === selectedProvider.bookableListingId
      ) ?? null
    );
  }, [selectedProvider]);

  useEffect(() => {
    if (bookableListing?.packageOptions?.[0]) {
      setSelectedPackageId(bookableListing.packageOptions[0].id);
    } else {
      setSelectedPackageId('');
    }
    setTripDirection('one-way');
    setBookingUnits(1);
    setBookingDate(search.checkIn || '2026-12-10');
  }, [selectedProvider?.id, bookableListing, search.checkIn]);

  const handleSelectProvider = (provider: TransportProviderRecord) => {
    setSelectedProviderId(provider.id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBackToDirectory = () => {
    setSelectedProviderId(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleImageError = (id: string) => {
    setFailedImages((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const toggleSidebarCategory = (category: TransportSidebarCategory) => {
    setSelectedSidebarCategories((prev) =>
      prev.includes(category)
        ? prev.filter((item) => item !== category)
        : [...prev, category]
    );
    setCurrentPage(1);
  };

  const toggleVehicleType = (vehicleType: TransportVehicleType) => {
    setSelectedVehicleTypes((prev) =>
      prev.includes(vehicleType)
        ? prev.filter((item) => item !== vehicleType)
        : [...prev, vehicleType]
    );
    setCurrentPage(1);
  };

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (searchQuery.trim()) count += 1;
    if (topCategory !== 'all') count += 1;
    if (selectedLocation !== 'All Zambia') count += 1;
    count += selectedSidebarCategories.length;
    if (onlyVerified) count += 1;
    if (onlyRated) count += 1;
    if (priceFilter !== 'all') count += 1;
    count += selectedVehicleTypes.length;
    return count;
  }, [
    searchQuery,
    topCategory,
    selectedLocation,
    selectedSidebarCategories,
    onlyVerified,
    onlyRated,
    priceFilter,
    selectedVehicleTypes,
  ]);

  const handleClearAllFilters = () => {
    setSearchQuery('');
    setTopCategory('all');
    setSelectedLocation('All Zambia');
    setSelectedSidebarCategories([]);
    setOnlyVerified(false);
    setOnlyRated(false);
    setPriceFilter('all');
    setSelectedVehicleTypes([]);
    setCurrentPage(1);
  };

  const filteredAndSortedProviders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const filtered = TRANSPORT_PROVIDERS_DATABASE.filter((provider) => {
      if (q) {
        const haystack = [
          provider.name,
          provider.primaryCategoryLabel,
          provider.locationLabel,
          provider.shortDescription,
          provider.serviceDetails,
          provider.operatingLocationsList.join(' '),
          provider.sidebarCategories.join(' '),
          provider.vehicleTypes.join(' '),
          provider.vehicleOrAircraftInfo || '',
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }

      if (topCategory !== 'all' && !provider.topCategories.includes(topCategory)) {
        return false;
      }

      if (
        selectedLocation !== 'All Zambia' &&
        !provider.locations.includes(selectedLocation)
      ) {
        return false;
      }

      if (
        selectedSidebarCategories.length > 0 &&
        !selectedSidebarCategories.some((cat) =>
          provider.sidebarCategories.includes(cat)
        )
      ) {
        return false;
      }

      if (onlyVerified && !provider.isVerified) {
        return false;
      }

      if (onlyRated && (provider.rating === null || provider.reviewCount === null)) {
        return false;
      }

      if (priceFilter !== 'all') {
        if (provider.priceAmount === null) return false;
        if (priceFilter === 'under-60' && provider.priceAmount >= 60) return false;
        if (
          priceFilter === '60-to-120' &&
          (provider.priceAmount < 60 || provider.priceAmount > 120)
        ) {
          return false;
        }
        if (priceFilter === 'over-120' && provider.priceAmount <= 120) return false;
      }

      if (
        selectedVehicleTypes.length > 0 &&
        !selectedVehicleTypes.some((vt) => provider.vehicleTypes.includes(vt))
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
            hasAvailablePrice(item.priceAmount) && Boolean(item.priceUnitLabel)
        )
      );
    } else if (sortBy === 'most-reviewed') {
      sorted.sort(compareByMostReviewed);
    } else if (sortBy === 'highest-rated') {
      sorted.sort(compareByHighestRated);
    } else if (sortBy === 'recommended') {
      sorted.sort((a, b) => {
        if (a.isVerified !== b.isVerified) return a.isVerified ? -1 : 1;
        const aRated = a.rating !== null ? 1 : 0;
        const bRated = b.rating !== null ? 1 : 0;
        if (aRated !== bRated) return bRated - aRated;
        if ((a.rating ?? 0) !== (b.rating ?? 0)) {
          return (b.rating ?? 0) - (a.rating ?? 0);
        }
        if ((a.reviewCount ?? 0) !== (b.reviewCount ?? 0)) {
          return (b.reviewCount ?? 0) - (a.reviewCount ?? 0);
        }
        return a.orderNumber - b.orderNumber;
      });
    } else if (sortBy === 'az') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'za') {
      sorted.sort((a, b) => b.name.localeCompare(a.name));
    } else if (sortBy === 'location') {
      sorted.sort((a, b) => {
        const locCmp = a.locationLabel.localeCompare(b.locationLabel);
        return locCmp !== 0 ? locCmp : compareByMostReviewed(a, b);
      });
    }

    return sorted;
  }, [
    searchQuery,
    topCategory,
    selectedLocation,
    selectedSidebarCategories,
    onlyVerified,
    onlyRated,
    priceFilter,
    selectedVehicleTypes,
    sortBy,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredAndSortedProviders.length / PAGE_SIZE)
  );
  const safePage = Math.min(currentPage, totalPages);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedProviders = useMemo(() => {
    const start = (safePage - 1) * PAGE_SIZE;
    return filteredAndSortedProviders.slice(start, start + PAGE_SIZE);
  }, [filteredAndSortedProviders, safePage]);

  const goToPage = (page: number) => {
    const clamped = Math.max(1, Math.min(totalPages, page));
    setCurrentPage(clamped);
    window.scrollTo({ top: 180, behavior: 'smooth' });
  };

  // =========================================================================
  // INDIVIDUAL PROVIDER DETAIL PAGE VIEW
  // =========================================================================
  if (selectedProvider) {
    const isFavourite = favouriteIds.has(selectedProvider.id);
    const hasPhoto =
      Boolean(selectedProvider.imageUrl) &&
      !failedImages.has(selectedProvider.id);

    const activePackage = bookableListing?.packageOptions?.find(
      (pkg) => pkg.id === selectedPackageId
    );

    const calculatedUnitPrice = (() => {
      if (!bookableListing) return selectedProvider.priceAmount ?? 0;
      if (bookableListing.isCarHire && activePackage) {
        return activePackage.unitPrice;
      }
      if (!bookableListing.isCarHire && tripDirection === 'round-trip') {
        return bookableListing.roundTripPrice ?? bookableListing.basePrice * 2;
      }
      return bookableListing.basePrice;
    })();

    const handleBookVerifiedTransport = () => {
      if (selectedProvider.priceAmount === null) return;
      const optionLabel = bookableListing?.isCarHire
        ? activePackage?.name || selectedProvider.primaryCategoryLabel
        : tripDirection === 'round-trip'
          ? `Round-Trip Transfer (${bookableListing?.airportCode || 'LVI'} ↔ ${bookableListing?.destinationShort || 'Hotel'})`
          : `One-Way Transfer (${bookableListing?.airportCode || 'LVI'} ↔ ${bookableListing?.destinationShort || 'Hotel'})`;

      onAddToTrip({
        listingId: selectedProvider.bookableListingId || selectedProvider.id,
        category: 'transport',
        title: selectedProvider.name,
        city: resolveTransportCity(selectedProvider),
        imageUrl: selectedProvider.imageUrl,
        unitPrice: calculatedUnitPrice,
        quantity: bookingUnits,
        unitLabel: selectedProvider.priceUnitLabel || 'trip',
        configurationSummary: `${optionLabel} · ${bookingDate}`,
        selectedDate: bookingDate,
        selectedOptionName: optionLabel,
        tripDirection: bookableListing?.isCarHire ? undefined : tripDirection,
      });
    };

    return (
      <div className="bg-[#FAFBF9] min-h-screen">
        {/* Top Breadcrumb Bar */}
        <div className="bg-white border-b border-black/[0.07]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#002B11]/65"
            >
              <button
                type="button"
                onClick={onNavigateHome}
                className="inline-flex items-center gap-1 hover:text-[#00AA6C] transition-colors cursor-pointer"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#002B11]/35 shrink-0" />
              <button
                type="button"
                onClick={handleBackToDirectory}
                className="hover:text-[#00AA6C] transition-colors cursor-pointer"
              >
                Transport Services and Providers in Zambia
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-[#002B11]/35 shrink-0" />
              <span className="text-[#002B11] font-semibold truncate max-w-[260px] sm:max-w-md">
                {selectedProvider.name}
              </span>
            </nav>

            <div className="mt-3">
              <button
                type="button"
                onClick={handleBackToDirectory}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#002B11] hover:text-[#00AA6C] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to all transport providers</span>
              </button>
            </div>
          </div>
        </div>

        {/* Provider Detail Workspace */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Main Showcase & Information */}
            <div className="lg:col-span-8 space-y-6">
              <div className="rounded-2xl overflow-hidden border border-black/[0.08] bg-white shadow-xs">
                <div className="aspect-[16/9] w-full bg-[#E9EFEA] relative">
                  {hasPhoto ? (
                    <img
                      src={selectedProvider.imageUrl}
                      alt={`${selectedProvider.name} — ${selectedProvider.primaryCategoryLabel} in ${selectedProvider.locationLabel}`}
                      onError={() => handleImageError(selectedProvider.id)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <IllustrativeTransportVisual
                      name={selectedProvider.name}
                      locationLabel={selectedProvider.locationLabel}
                      categoryLabel={selectedProvider.primaryCategoryLabel}
                      vehicleKind={selectedProvider.visualVehicleKind}
                      seed={selectedProvider.id}
                    />
                  )}
                </div>

                <div className="p-6 sm:p-8 space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold">
                        <span className="text-[#00AA6C] uppercase tracking-wider">
                          {selectedProvider.primaryCategoryLabel}
                        </span>
                        {selectedProvider.isVerified && (
                          <span className="inline-flex items-center gap-1 text-[#002B11]">
                            <CheckCircle2 className="w-4 h-4 text-[#00AA6C]" />
                            <span>Verified Provider</span>
                          </span>
                        )}
                      </div>

                      <h1 className="text-2xl sm:text-3xl font-display font-extrabold text-[#002B11] tracking-tight leading-tight">
                        {selectedProvider.name}
                      </h1>

                      <div className="flex flex-wrap items-center gap-3 text-sm text-[#002B11]/75">
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-4 h-4 text-[#00AA6C] shrink-0" />
                          <span>{selectedProvider.locationLabel}, Zambia</span>
                        </span>
                        <span className="text-[#002B11]/30">·</span>
                        <span className="text-xs text-[#002B11]/65">
                          {selectedProvider.coordinates.hubLabel}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onToggleFavourite(selectedProvider.id)}
                      aria-pressed={isFavourite}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-bold transition-colors cursor-pointer ${
                        isFavourite
                          ? 'bg-[#002B11] border-[#002B11] text-[#34E0A1]'
                          : 'bg-white border-black/15 text-[#002B11] hover:border-[#002B11]'
                      }`}
                    >
                      <Heart
                        className="w-4 h-4"
                        fill={isFavourite ? 'currentColor' : 'none'}
                      />
                      <span>{isFavourite ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>

                  {selectedProvider.rating !== null &&
                    selectedProvider.reviewCount !== null && (
                      <div className="pt-2">
                        <BubbleRating
                          rating={selectedProvider.rating}
                          reviewCount={selectedProvider.reviewCount}
                          size="md"
                        />
                      </div>
                    )}

                  <div className="pt-4 border-t border-black/[0.07]">
                    <h2 className="text-base font-display font-bold text-[#002B11] mb-2">
                      Service Overview
                    </h2>
                    <p className="text-sm text-[#002B11]/80 leading-relaxed">
                      {selectedProvider.serviceDetails}
                    </p>
                    {selectedProvider.verificationLabel && (
                      <p className="mt-2.5 text-xs text-[#002B11]/60 flex items-center gap-1.5">
                        <ShieldCheck className="w-4 h-4 text-[#00AA6C] shrink-0" />
                        <span>{selectedProvider.verificationLabel}</span>
                      </p>
                    )}
                  </div>

                  {/* Structured Service Attributes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                    <div className="p-4 rounded-xl bg-[#F6F8F6] border border-black/[0.06]">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#002B11]/55 mb-1.5">
                        Operating Locations
                      </div>
                      <p className="text-sm font-semibold text-[#002B11] leading-snug">
                        {selectedProvider.operatingLocationsList.join(' · ')}
                      </p>
                    </div>

                    <div className="p-4 rounded-xl bg-[#F6F8F6] border border-black/[0.06]">
                      <div className="text-[11px] font-bold uppercase tracking-wider text-[#002B11]/55 mb-1.5">
                        Vehicle & Fleet Categories
                      </div>
                      <p className="text-sm font-semibold text-[#002B11] leading-snug">
                        {selectedProvider.vehicleOrAircraftInfo ||
                          selectedProvider.vehicleTypes.join(' · ')}
                      </p>
                    </div>
                  </div>

                  {/* Highlights & Inclusions */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2">
                    <div>
                      <h3 className="text-sm font-display font-bold text-[#002B11] mb-2.5">
                        Key Services & Highlights
                      </h3>
                      <ul className="space-y-2">
                        {selectedProvider.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#002B11]/80"
                          >
                            <Check className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h3 className="text-sm font-display font-bold text-[#002B11] mb-2.5">
                        Standard Operational Scope
                      </h3>
                      <ul className="space-y-2">
                        {selectedProvider.inclusions.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2 text-xs sm:text-sm text-[#002B11]/80"
                          >
                            <Check className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Guest Reviews Section */}
              <div className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-lg font-display font-bold text-[#002B11]">
                    Traveler Ratings & Reviews
                  </h2>
                  {selectedProvider.rating !== null &&
                    selectedProvider.reviewCount !== null && (
                      <BubbleRating
                        rating={selectedProvider.rating}
                        reviewCount={selectedProvider.reviewCount}
                        size="sm"
                      />
                    )}
                </div>

                {selectedProvider.reviews.length > 0 ? (
                  <div className="space-y-4 pt-2">
                    {selectedProvider.reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="p-4 rounded-xl bg-[#FAFBF9] border border-black/[0.06] space-y-1.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[#002B11]">
                            {rev.title}
                          </span>
                          <span className="text-xs font-bold text-[#00AA6C] tabular-nums">
                            {rev.rating.toFixed(1)}/5
                          </span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#002B11]/75 leading-relaxed">
                          “{rev.comment}”
                        </p>
                        <div className="text-[11px] text-[#002B11]/55">
                          {rev.author} · {rev.origin} · {rev.date}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : selectedProvider.rating !== null &&
                  selectedProvider.reviewCount !== null ? (
                  <p className="text-xs sm:text-sm text-[#002B11]/70 leading-relaxed">
                    Aggregate traveler rating of{' '}
                    <strong className="text-[#002B11]">
                      {selectedProvider.rating.toFixed(1)}/5
                    </strong>{' '}
                    recorded across{' '}
                    <strong className="text-[#002B11]">
                      {selectedProvider.reviewCount.toLocaleString()}
                    </strong>{' '}
                    {selectedProvider.reviewCount === 1 ? 'review' : 'reviews'}.
                    Written excerpts have not been synced for this directory entry.
                  </p>
                ) : (
                  <p className="text-xs sm:text-sm text-[#002B11]/65 leading-relaxed">
                    No guest reviews or ratings have been published for{' '}
                    {selectedProvider.name} in the directory yet.
                  </p>
                )}
              </div>
            </div>

            {/* Right Sticky Pricing / Booking / Directory Status Panel */}
            <aside className="lg:col-span-4 lg:sticky lg:top-6 space-y-4">
              {selectedProvider.priceAmount !== null &&
              selectedProvider.priceUnitLabel ? (
                <div className="rounded-2xl border border-black/[0.1] bg-white p-6 shadow-sm space-y-5">
                  <div>
                    <div className="text-xs font-bold uppercase tracking-wider text-[#00AA6C]">
                      Verified Online Rate
                    </div>
                    <div className="mt-1 flex items-baseline gap-1.5">
                      <span className="text-3xl font-display font-extrabold text-[#002B11] tabular-nums">
                        ${calculatedUnitPrice}
                      </span>
                      <span className="text-sm text-[#002B11]/65">
                        / {selectedProvider.priceUnitLabel}
                      </span>
                    </div>
                  </div>

                  {bookableListing?.isCarHire &&
                  bookableListing.packageOptions &&
                  bookableListing.packageOptions.length > 0 ? (
                    <div className="space-y-2">
                      <label className="block text-xs font-bold text-[#002B11]">
                        Select Vehicle Class
                      </label>
                      <div className="space-y-2">
                        {bookableListing.packageOptions.map((pkg) => {
                          const active = selectedPackageId === pkg.id;
                          return (
                            <button
                              key={pkg.id}
                              type="button"
                              onClick={() => setSelectedPackageId(pkg.id)}
                              className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                                active
                                  ? 'border-[#00AA6C] bg-[#EDF8F3]'
                                  : 'border-black/10 hover:border-black/25'
                              }`}
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-bold text-[#002B11]">
                                  {pkg.name}
                                </span>
                                <span className="text-xs font-extrabold text-[#002B11] tabular-nums">
                                  ${pkg.unitPrice}/day
                                </span>
                              </div>
                              <p className="text-[11px] text-[#002B11]/65 mt-0.5">
                                {pkg.description}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    bookableListing &&
                    !bookableListing.isCarHire && (
                      <div className="space-y-2">
                        <label className="block text-xs font-bold text-[#002B11]">
                          Transfer Option
                        </label>
                        <div className="grid grid-cols-2 gap-2">
                          <button
                            type="button"
                            onClick={() => setTripDirection('one-way')}
                            className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                              tripDirection === 'one-way'
                                ? 'border-[#00AA6C] bg-[#EDF8F3]'
                                : 'border-black/10 hover:border-black/25'
                            }`}
                          >
                            <div className="text-xs font-bold text-[#002B11]">
                              One-Way
                            </div>
                            <div className="text-xs font-extrabold text-[#00AA6C] tabular-nums">
                              ${bookableListing.basePrice}
                            </div>
                          </button>
                          <button
                            type="button"
                            onClick={() => setTripDirection('round-trip')}
                            className={`p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                              tripDirection === 'round-trip'
                                ? 'border-[#00AA6C] bg-[#EDF8F3]'
                                : 'border-black/10 hover:border-black/25'
                            }`}
                          >
                            <div className="text-xs font-bold text-[#002B11]">
                              Round-Trip
                            </div>
                            <div className="text-xs font-extrabold text-[#00AA6C] tabular-nums">
                              ${bookableListing.roundTripPrice ?? bookableListing.basePrice * 2}
                            </div>
                          </button>
                        </div>
                      </div>
                    )
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="transport-detail-date"
                        className="block text-xs font-bold text-[#002B11] mb-1"
                      >
                        Pickup Date
                      </label>
                      <div className="relative">
                        <Calendar className="w-3.5 h-3.5 text-[#00AA6C] absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          id="transport-detail-date"
                          type="date"
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="w-full pl-8 pr-2 py-2 rounded-lg border border-black/15 text-xs font-medium text-[#002B11] focus:outline-none focus:border-[#00AA6C]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-[#002B11] mb-1">
                        {selectedProvider.priceUnitLabel === 'day'
                          ? 'Rental Days'
                          : 'Vehicles'}
                      </label>
                      <div className="flex items-center justify-between border border-black/15 rounded-lg px-2 py-1.5">
                        <button
                          type="button"
                          onClick={() => setBookingUnits((u) => Math.max(1, u - 1))}
                          aria-label="Decrease quantity"
                          className="p-1 rounded hover:bg-[#F2F2F2] text-[#002B11] cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="text-xs font-bold text-[#002B11] tabular-nums">
                          {bookingUnits}
                        </span>
                        <button
                          type="button"
                          onClick={() => setBookingUnits((u) => Math.min(30, u + 1))}
                          aria-label="Increase quantity"
                          className="p-1 rounded hover:bg-[#F2F2F2] text-[#002B11] cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-black/[0.07] flex items-center justify-between text-sm">
                    <span className="font-semibold text-[#002B11]/75">
                      Estimated Total
                    </span>
                    <span className="text-lg font-display font-extrabold text-[#002B11] tabular-nums">
                      ${(calculatedUnitPrice * bookingUnits).toLocaleString()}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleBookVerifiedTransport}
                    className="w-full py-3 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white font-display font-bold text-sm transition-colors cursor-pointer"
                  >
                    Add to Trip Bill
                  </button>
                </div>
              ) : (
                <div className="rounded-2xl border border-black/[0.1] bg-white p-6 shadow-sm space-y-4">
                  <div className="flex items-start gap-2.5">
                    <Info className="w-5 h-5 text-[#00AA6C] shrink-0 mt-0.5" />
                    <div>
                      <h2 className="text-base font-display font-bold text-[#002B11]">
                        Rates & Availability
                      </h2>
                      <p className="text-xs sm:text-sm text-[#002B11]/70 mt-1 leading-relaxed">
                        Published rates, seasonal schedules, and direct booking contact details are not yet listed in the ZambiaWay directory for this provider.
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-xl bg-[#F6F8F6] border border-black/[0.06] space-y-1.5 text-xs text-[#002B11]/75">
                    <div className="font-bold text-[#002B11]">
                      Listed Service Scope
                    </div>
                    <div>Category: {selectedProvider.primaryCategoryLabel}</div>
                    <div>
                      Hub: {selectedProvider.operatingLocationsList.join(', ')}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleFavourite(selectedProvider.id)}
                    className={`w-full py-2.5 rounded-full border text-xs font-bold transition-colors cursor-pointer flex items-center justify-center gap-2 ${
                      isFavourite
                        ? 'bg-[#002B11] border-[#002B11] text-[#34E0A1]'
                        : 'bg-white border-[#002B11] text-[#002B11] hover:bg-[#F2F2F2]'
                    }`}
                  >
                    <Heart
                      className="w-4 h-4"
                      fill={isFavourite ? 'currentColor' : 'none'}
                    />
                    <span>
                      {isFavourite
                        ? 'Saved in Favourites'
                        : 'Save Provider to Favourites'}
                    </span>
                  </button>
                </div>
              )}
            </aside>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // SIDEBAR FILTER PANEL CONTENT (REUSED ON DESKTOP & MOBILE DRAWER)
  // =========================================================================
  const renderFilterControls = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-black/[0.08]">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="w-4 h-4 text-[#00AA6C]" />
          <h2 className="text-sm font-display font-extrabold text-[#002B11] uppercase tracking-wider">
            Filters
          </h2>
        </div>
        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={handleClearAllFilters}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#00AA6C] hover:text-[#002B11] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Clear All Filters</span>
          </button>
        )}
      </div>

      {/* Location */}
      <div className="space-y-2.5">
        <h3 className="text-xs font-display font-bold uppercase tracking-wider text-[#002B11]/65">
          Location
        </h3>
        <div className="space-y-1.5">
          {TRANSPORT_LOCATIONS.map((loc) => {
            const active = selectedLocation === loc;
            return (
              <label
                key={loc}
                className="flex items-center gap-2.5 text-sm text-[#002B11] cursor-pointer py-0.5 hover:text-[#00AA6C]"
              >
                <input
                  type="radio"
                  name="transport-location"
                  checked={active}
                  onChange={() => {
                    setSelectedLocation(loc);
                    setCurrentPage(1);
                  }}
                  className="accent-[#00AA6C] w-4 h-4 cursor-pointer"
                />
                <span className={active ? 'font-bold text-[#002B11]' : 'font-normal'}>
                  {loc}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Transport Category */}
      <div className="space-y-2.5 pt-4 border-t border-black/[0.07]">
        <h3 className="text-xs font-display font-bold uppercase tracking-wider text-[#002B11]/65">
          Transport Category
        </h3>
        <div className="space-y-1.5">
          {TRANSPORT_SIDEBAR_CATEGORIES.map((category) => {
            const checked = selectedSidebarCategories.includes(category);
            return (
              <label
                key={category}
                className="flex items-center gap-2.5 text-sm text-[#002B11] cursor-pointer py-0.5 hover:text-[#00AA6C]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleSidebarCategory(category)}
                  className="accent-[#00AA6C] w-4 h-4 rounded cursor-pointer"
                />
                <span className={checked ? 'font-bold' : 'font-normal'}>
                  {category}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Verification & Ratings */}
      <div className="space-y-2.5 pt-4 border-t border-black/[0.07]">
        <h3 className="text-xs font-display font-bold uppercase tracking-wider text-[#002B11]/65">
          Verification & Reviews
        </h3>
        <label className="flex items-center gap-2.5 text-sm text-[#002B11] cursor-pointer py-0.5 hover:text-[#00AA6C]">
          <input
            type="checkbox"
            checked={onlyVerified}
            onChange={(e) => {
              setOnlyVerified(e.target.checked);
              setCurrentPage(1);
            }}
            className="accent-[#00AA6C] w-4 h-4 rounded cursor-pointer"
          />
          <span className={onlyVerified ? 'font-bold' : 'font-normal'}>
            Verified Providers
          </span>
        </label>
        <label className="flex items-center gap-2.5 text-sm text-[#002B11] cursor-pointer py-0.5 hover:text-[#00AA6C]">
          <input
            type="checkbox"
            checked={onlyRated}
            onChange={(e) => {
              setOnlyRated(e.target.checked);
              setCurrentPage(1);
            }}
            className="accent-[#00AA6C] w-4 h-4 rounded cursor-pointer"
          />
          <span className={onlyRated ? 'font-bold' : 'font-normal'}>
            Rated Providers
          </span>
        </label>
      </div>

      {/* Price Range (Verified Rates Only) */}
      <div className="space-y-2.5 pt-4 border-t border-black/[0.07]">
        <div>
          <h3 className="text-xs font-display font-bold uppercase tracking-wider text-[#002B11]/65">
            Price Range
          </h3>
          <p className="text-[11px] text-[#002B11]/55 mt-0.5">
            Applies to listings with verified published rates
          </p>
        </div>
        <div className="space-y-1.5">
          {PRICE_OPTIONS.map((opt) => {
            const active = priceFilter === opt.value;
            return (
              <label
                key={opt.value}
                className="flex items-center gap-2.5 text-sm text-[#002B11] cursor-pointer py-0.5 hover:text-[#00AA6C]"
              >
                <input
                  type="radio"
                  name="transport-price"
                  checked={active}
                  onChange={() => {
                    setPriceFilter(opt.value);
                    setCurrentPage(1);
                  }}
                  className="accent-[#00AA6C] w-4 h-4 cursor-pointer"
                />
                <span className={active ? 'font-bold' : 'font-normal'}>
                  {opt.label}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Vehicle Type */}
      <div className="space-y-2.5 pt-4 border-t border-black/[0.07]">
        <h3 className="text-xs font-display font-bold uppercase tracking-wider text-[#002B11]/65">
          Vehicle Type
        </h3>
        <div className="space-y-1.5">
          {TRANSPORT_VEHICLE_TYPES.map((vt) => {
            const checked = selectedVehicleTypes.includes(vt);
            return (
              <label
                key={vt}
                className="flex items-center gap-2.5 text-sm text-[#002B11] cursor-pointer py-0.5 hover:text-[#00AA6C]"
              >
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggleVehicleType(vt)}
                  className="accent-[#00AA6C] w-4 h-4 rounded cursor-pointer"
                />
                <span className={checked ? 'font-bold' : 'font-normal'}>{vt}</span>
              </label>
            );
          })}
        </div>
      </div>

      {activeFilterCount > 0 && (
        <button
          type="button"
          onClick={handleClearAllFilters}
          className="w-full py-2.5 rounded-full border border-[#002B11]/20 hover:border-[#002B11] text-xs font-bold text-[#002B11] transition-colors cursor-pointer"
        >
          Clear All Filters
        </button>
      )}
    </div>
  );

  // =========================================================================
  // MAIN LISTING PAGE VIEW
  // =========================================================================
  const startRange =
    filteredAndSortedProviders.length === 0
      ? 0
      : (safePage - 1) * PAGE_SIZE + 1;
  const endRange = Math.min(
    safePage * PAGE_SIZE,
    filteredAndSortedProviders.length
  );

  return (
    <div className="bg-[#FAFBF9] min-h-screen">
      {/* Header & Breadcrumb */}
      <header className="bg-white border-b border-black/[0.07]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-6 space-y-4">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#002B11]/65"
          >
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1 hover:text-[#00AA6C] transition-colors cursor-pointer"
            >
              <Home className="w-3.5 h-3.5" />
              <span>Home</span>
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#002B11]/35 shrink-0" />
            <span className="text-[#002B11] font-semibold">
              Transport Services and Providers in Zambia
            </span>
          </nav>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-3xl space-y-1.5">
              <h1 className="text-2xl sm:text-4xl font-display font-extrabold text-[#002B11] tracking-tight">
                Transport Services and Providers in Zambia
              </h1>
              <p className="text-sm sm:text-base text-[#002B11]/70 leading-relaxed">
                Explore trusted transport companies across Zambia, including airport transfers, car rentals, 4x4 safari vehicles, intercity shuttles, domestic flights, air charters and taxi services.
              </p>
            </div>

            <div className="shrink-0 text-sm font-bold text-[#002B11] tabular-nums">
              <span className="text-[#00AA6C]">
                {TRANSPORT_PROVIDERS_DATABASE.length}
              </span>{' '}
              transport providers across Zambia
            </div>
          </div>

          {/* Horizontal Category Filter Bar (10 categories with icons, no fake counts) */}
          <div
            role="tablist"
            aria-label="Transport service categories"
            className="flex flex-nowrap items-center gap-2 overflow-x-auto no-scrollbar pt-2 pb-1"
          >
            {TRANSPORT_TOP_CATEGORIES.map((cat) => {
              const active = topCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setTopCategory(cat.id);
                    setCurrentPage(1);
                  }}
                  className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#002B11] border-[#002B11] text-[#34E0A1]'
                      : 'bg-white border-black/10 text-[#002B11] hover:border-[#002B11]/40 hover:bg-[#F6F8F6]'
                  }`}
                >
                  {TOP_CATEGORY_ICONS[cat.id]}
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      {/* Main Two-Column Directory Layout */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 lg:py-8">
        {/* Top Search, Sort & View Controls */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 mb-6">
          {/* Search Input */}
          <div className="relative flex-1 max-w-xl">
            <Search className="w-4 h-4 text-[#002B11]/50 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search transport companies, services or destinations..."
              aria-label="Search transport companies, services or destinations"
              className="w-full pl-10 pr-9 py-2.5 rounded-full bg-white border border-black/15 text-sm text-[#002B11] placeholder:text-[#002B11]/45 focus:outline-none focus:border-[#00AA6C]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCurrentPage(1);
                }}
                aria-label="Clear search query"
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full hover:bg-[#F2F2F2] text-[#002B11]/60 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Mobile Filter Drawer Trigger */}
            <button
              type="button"
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-black/15 text-xs font-bold text-[#002B11] cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#00AA6C]" />
              <span>Filters</span>
              {activeFilterCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#002B11] text-[#34E0A1] text-[10px] tabular-nums">
                  {activeFilterCount}
                </span>
              )}
            </button>

            {/* Sort Dropdown */}
            <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white border border-black/15 text-xs font-bold text-[#002B11]">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
              <label htmlFor="transport-sort-select" className="sr-only">
                Sort transport providers
              </label>
              <select
                id="transport-sort-select"
                value={sortBy}
                onChange={(e) => {
                  setSortBy(e.target.value as TransportSortOption);
                  setCurrentPage(1);
                }}
                className="bg-transparent text-xs font-bold text-[#002B11] focus:outline-none cursor-pointer"
              >
                {SORT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    Sort: {opt.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Grid / List / Map Toggle */}
            <div
              role="group"
              aria-label="View mode"
              className="inline-flex items-center rounded-full bg-white border border-black/15 p-0.5"
            >
              <button
                type="button"
                onClick={() => setDisplayMode('grid')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  displayMode === 'grid'
                    ? 'bg-[#002B11] text-white'
                    : 'text-[#002B11]/75 hover:text-[#002B11]'
                }`}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span>Grid</span>
              </button>
              <button
                type="button"
                onClick={() => setDisplayMode('list')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  displayMode === 'list'
                    ? 'bg-[#002B11] text-white'
                    : 'text-[#002B11]/75 hover:text-[#002B11]'
                }`}
              >
                <List className="w-3.5 h-3.5" />
                <span>List</span>
              </button>
              <button
                type="button"
                onClick={() => setDisplayMode('map')}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                  displayMode === 'map'
                    ? 'bg-[#002B11] text-white'
                    : 'text-[#002B11]/75 hover:text-[#002B11]'
                }`}
              >
                <MapIcon className="w-3.5 h-3.5" />
                <span>Map</span>
              </button>
            </div>
          </div>
        </div>

        {/* Content Split: Sidebar + Results */}
        <div className="flex flex-col lg:flex-row gap-7 items-start">
          {/* Desktop Filter Sidebar */}
          <aside
            aria-label="Transport directory filters"
            className="hidden lg:block w-72 shrink-0 rounded-2xl border border-black/[0.08] bg-white p-5 sticky top-6"
          >
            {renderFilterControls()}
          </aside>

          {/* Main Results Column */}
          <div className="flex-1 min-w-0 w-full space-y-5">
            {/* Result Status & Active Filter Clear */}
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm text-[#002B11]/75">
              <div className="tabular-nums">
                {filteredAndSortedProviders.length === 0 ? (
                  <span>No transport providers match the selected filters.</span>
                ) : displayMode === 'map' ? (
                  <span>
                    Displaying{' '}
                    <strong className="text-[#002B11]">
                      {filteredAndSortedProviders.length}
                    </strong>{' '}
                    of {TRANSPORT_PROVIDERS_DATABASE.length} transport providers on map
                  </span>
                ) : (
                  <span>
                    Showing{' '}
                    <strong className="text-[#002B11]">
                      {startRange}–{endRange}
                    </strong>{' '}
                    of{' '}
                    <strong className="text-[#002B11]">
                      {filteredAndSortedProviders.length}
                    </strong>{' '}
                    {filteredAndSortedProviders.length === 1
                      ? 'transport provider'
                      : 'transport providers'}
                  </span>
                )}
              </div>

              {activeFilterCount > 0 && (
                <button
                  type="button"
                  onClick={handleClearAllFilters}
                  className="text-xs font-bold text-[#00AA6C] hover:text-[#002B11] underline underline-offset-4 cursor-pointer"
                >
                  Reset {activeFilterCount}{' '}
                  {activeFilterCount === 1 ? 'filter' : 'filters'}
                </button>
              )}
            </div>

            {filteredAndSortedProviders.length === 0 ? (
              <div className="rounded-2xl border border-black/[0.08] bg-white p-10 text-center space-y-3">
                <p className="text-base font-display font-bold text-[#002B11]">
                  No transport providers found
                </p>
                <p className="text-sm text-[#002B11]/65 max-w-md mx-auto">
                  Try clearing one or more filters, or broaden your location and search terms across Zambia.
                </p>
                <button
                  type="button"
                  onClick={handleClearAllFilters}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Clear All Filters</span>
                </button>
              </div>
            ) : displayMode === 'map' ? (
              <TransportMapView
                providers={filteredAndSortedProviders}
                favouriteIds={favouriteIds}
                onToggleFavourite={onToggleFavourite}
                onSelectProvider={handleSelectProvider}
                onSwitchToList={() => setDisplayMode('grid')}
              />
            ) : (
              <>
                {/* Grid or List View */}
                {displayMode === 'grid' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                    {paginatedProviders.map((provider) => {
                      const isFav = favouriteIds.has(provider.id);
                      const hasPhoto =
                        Boolean(provider.imageUrl) &&
                        !failedImages.has(provider.id);

                      return (
                        <article
                          key={provider.id}
                          className="group rounded-2xl border border-black/[0.08] bg-white overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-black/15"
                        >
                          <div className="relative aspect-[16/10] bg-[#E9EFEA] overflow-hidden">
                            <button
                              type="button"
                              onClick={() => handleSelectProvider(provider)}
                              className="block w-full h-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C]"
                            >
                              {hasPhoto ? (
                                <img
                                  src={provider.imageUrl}
                                  alt={`${provider.name} — ${provider.primaryCategoryLabel}`}
                                  loading="lazy"
                                  onError={() => handleImageError(provider.id)}
                                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                                />
                              ) : (
                                <IllustrativeTransportVisual
                                  name={provider.name}
                                  locationLabel={provider.locationLabel}
                                  categoryLabel={provider.primaryCategoryLabel}
                                  vehicleKind={provider.visualVehicleKind}
                                  seed={provider.id}
                                />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => onToggleFavourite(provider.id)}
                              aria-pressed={isFav}
                              aria-label={
                                isFav
                                  ? `Remove ${provider.name} from favourites`
                                  : `Save ${provider.name} to favourites`
                              }
                              className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition-colors cursor-pointer ${
                                isFav
                                  ? 'bg-[#002B11] text-[#34E0A1]'
                                  : 'bg-white/95 hover:bg-white text-[#002B11]'
                              }`}
                            >
                              <Heart
                                className="w-4 h-4"
                                fill={isFav ? 'currentColor' : 'none'}
                              />
                            </button>
                          </div>

                          <div
                            onClick={() => handleSelectProvider(provider)}
                            className="p-4 flex-1 flex flex-col justify-between gap-3 cursor-pointer"
                          >
                            <div className="space-y-1.5">
                              <div className="flex items-center justify-between gap-2 text-xs font-bold">
                                <span className="text-[#00AA6C] truncate">
                                  {provider.primaryCategoryLabel}
                                </span>
                                {provider.isVerified && (
                                  <span className="inline-flex items-center gap-1 text-[#002B11] shrink-0">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00AA6C]" />
                                    <span>Verified</span>
                                  </span>
                                )}
                              </div>

                              <h2 className="text-[15px] font-display font-bold text-[#002B11] leading-snug line-clamp-2 group-hover:text-[#00AA6C] transition-colors">
                                {provider.name}
                              </h2>

                              <p className="text-xs text-[#002B11]/70 flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
                                <span className="truncate">
                                  {provider.locationLabel}
                                </span>
                              </p>

                              <p className="text-xs text-[#002B11]/65 leading-relaxed line-clamp-2 pt-0.5">
                                {provider.shortDescription}
                              </p>
                            </div>

                            <div className="pt-2.5 border-t border-black/[0.06] flex items-center justify-between gap-2">
                              <div>
                                {provider.rating !== null &&
                                provider.reviewCount !== null ? (
                                  <BubbleRating
                                    rating={provider.rating}
                                    reviewCount={provider.reviewCount}
                                    size="sm"
                                  />
                                ) : provider.priceAmount !== null &&
                                  provider.priceUnitLabel ? (
                                  <span className="text-xs font-extrabold text-[#002B11] tabular-nums">
                                    From ${provider.priceAmount}{' '}
                                    <span className="font-normal text-[#002B11]/60">
                                      /{provider.priceUnitLabel}
                                    </span>
                                  </span>
                                ) : (
                                  <span className="text-[11px] text-[#002B11]/55">
                                    {provider.vehicleTypes[0]}
                                  </span>
                                )}
                              </div>

                              <div className="flex items-center gap-2 shrink-0">
                                {provider.rating !== null &&
                                  provider.priceAmount !== null &&
                                  provider.priceUnitLabel && (
                                    <span className="text-xs font-extrabold text-[#002B11] tabular-nums">
                                      ${provider.priceAmount}
                                      <span className="font-normal text-[#002B11]/60">
                                        /{provider.priceUnitLabel}
                                      </span>
                                    </span>
                                  )}
                                <span className="text-xs font-bold text-[#002B11] group-hover:text-[#00AA6C] underline underline-offset-4">
                                  View Details
                                </span>
                              </div>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                ) : (
                  <div className="space-y-4">
                    {paginatedProviders.map((provider) => {
                      const isFav = favouriteIds.has(provider.id);
                      const hasPhoto =
                        Boolean(provider.imageUrl) &&
                        !failedImages.has(provider.id);

                      return (
                        <article
                          key={provider.id}
                          className="group rounded-2xl border border-black/[0.08] bg-white overflow-hidden flex flex-col sm:flex-row transition-all duration-200 hover:shadow-md hover:border-black/15"
                        >
                          <div className="relative sm:w-64 aspect-[16/10] sm:aspect-auto shrink-0 bg-[#E9EFEA] overflow-hidden">
                            <button
                              type="button"
                              onClick={() => handleSelectProvider(provider)}
                              className="block w-full h-full text-left cursor-pointer"
                            >
                              {hasPhoto ? (
                                <img
                                  src={provider.imageUrl}
                                  alt={`${provider.name} — ${provider.primaryCategoryLabel}`}
                                  loading="lazy"
                                  onError={() => handleImageError(provider.id)}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <IllustrativeTransportVisual
                                  name={provider.name}
                                  locationLabel={provider.locationLabel}
                                  categoryLabel={provider.primaryCategoryLabel}
                                  vehicleKind={provider.visualVehicleKind}
                                  seed={provider.id}
                                />
                              )}
                            </button>

                            <button
                              type="button"
                              onClick={() => onToggleFavourite(provider.id)}
                              aria-pressed={isFav}
                              aria-label={
                                isFav
                                  ? `Remove ${provider.name} from favourites`
                                  : `Save ${provider.name} to favourites`
                              }
                              className={`absolute top-3 right-3 w-9 h-9 rounded-full flex items-center justify-center shadow-sm transition-colors cursor-pointer ${
                                isFav
                                  ? 'bg-[#002B11] text-[#34E0A1]'
                                  : 'bg-white/95 hover:bg-white text-[#002B11]'
                              }`}
                            >
                              <Heart
                                className="w-4 h-4"
                                fill={isFav ? 'currentColor' : 'none'}
                              />
                            </button>
                          </div>

                          <div
                            onClick={() => handleSelectProvider(provider)}
                            className="p-5 flex-1 flex flex-col justify-between gap-3 cursor-pointer"
                          >
                            <div className="space-y-1.5">
                              <div className="flex flex-wrap items-center gap-3 text-xs font-bold">
                                <span className="text-[#00AA6C]">
                                  {provider.primaryCategoryLabel}
                                </span>
                                {provider.isVerified && (
                                  <span className="inline-flex items-center gap-1 text-[#002B11]">
                                    <CheckCircle2 className="w-3.5 h-3.5 text-[#00AA6C]" />
                                    <span>Verified</span>
                                  </span>
                                )}
                              </div>

                              <h2 className="text-lg font-display font-bold text-[#002B11] group-hover:text-[#00AA6C] transition-colors">
                                {provider.name}
                              </h2>

                              <p className="text-xs text-[#002B11]/70 flex items-center gap-1">
                                <MapPin className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
                                <span>{provider.locationLabel}, Zambia</span>
                                <span className="text-[#002B11]/30">·</span>
                                <span>{provider.vehicleTypes.join(', ')}</span>
                              </p>

                              <p className="text-xs sm:text-sm text-[#002B11]/70 leading-relaxed pt-1">
                                {provider.shortDescription}
                              </p>
                            </div>

                            <div className="pt-3 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3">
                              <div className="flex items-center gap-3">
                                {provider.rating !== null &&
                                  provider.reviewCount !== null && (
                                    <BubbleRating
                                      rating={provider.rating}
                                      reviewCount={provider.reviewCount}
                                      size="sm"
                                    />
                                  )}
                                {provider.priceAmount !== null &&
                                  provider.priceUnitLabel && (
                                    <span className="text-sm font-extrabold text-[#002B11] tabular-nums">
                                      From ${provider.priceAmount}{' '}
                                      <span className="text-xs font-normal text-[#002B11]/60">
                                        / {provider.priceUnitLabel}
                                      </span>
                                    </span>
                                  )}
                              </div>

                              <span className="inline-flex items-center px-4 py-1.5 rounded-full bg-[#34E0A1] group-hover:bg-[#00AA6C] text-[#002B11] group-hover:text-white text-xs font-extrabold transition-colors">
                                View Details
                              </span>
                            </div>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="pt-6 flex flex-wrap items-center justify-between gap-4 border-t border-black/[0.08]">
                    <p className="text-xs font-medium text-[#002B11]/65 tabular-nums">
                      Page {safePage} of {totalPages}
                    </p>

                    <CompactPagination
                      currentPage={safePage}
                      totalPages={totalPages}
                      onPageChange={goToPage}
                      ariaLabel="Transport directory pagination"
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Collapsible Filter Drawer */}
      {isMobileFilterOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Transport filters"
        >
          <div
            className="fixed inset-0 bg-black/50"
            onClick={() => setIsMobileFilterOpen(false)}
          />
          <div className="relative z-10 w-80 max-w-[85vw] bg-white h-full overflow-y-auto p-5 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <span className="text-base font-display font-extrabold text-[#002B11]">
                Filter Transport
              </span>
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                aria-label="Close filters"
                className="p-1.5 rounded-full hover:bg-[#F2F2F2] text-[#002B11] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderFilterControls()}
            <div className="mt-6 pt-4 border-t border-black/[0.08]">
              <button
                type="button"
                onClick={() => setIsMobileFilterOpen(false)}
                className="w-full py-2.5 rounded-full bg-[#002B11] text-[#34E0A1] text-xs font-bold cursor-pointer"
              >
                Show {filteredAndSortedProviders.length}{' '}
                {filteredAndSortedProviders.length === 1 ? 'Provider' : 'Providers'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
