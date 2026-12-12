import React, { useEffect, useRef, useState } from 'react';
import {
  BedDouble,
  Binoculars,
  Building2,
  Calendar,
  CalendarCheck,
  Car,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  Globe,
  Landmark,
  LayoutGrid,
  Luggage,
  MapPin,
  Minus,
  Mountain,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Trees,
  Users,
  Utensils,
  Waves,
  X,
} from 'lucide-react';
import { DIRECTORY_CATEGORIES, HERO_IMAGE_PATH } from '../data/catalog';
import {
  BookingCategory,
  CategoryFilter,
  CITIES_AND_TOWNS_DESTINATIONS,
  CityFilter,
  PARKS_AND_NATURAL_DESTINATIONS,
  POPULAR_DESTINATIONS,
  QuickFilterKey,
  SearchCriteria,
} from '../types/booking';

interface HeroSearchSectionProps {
  activeCategory: CategoryFilter;
  onSelectCategory: (category: CategoryFilter) => void;
  search: SearchCriteria;
  onUpdateSearch: (patch: Partial<SearchCriteria>) => void;
  activeQuickFilters: QuickFilterKey[];
  onToggleQuickFilter: (key: QuickFilterKey) => void;
  onClearFilters: () => void;
  categoryCounts: Record<CategoryFilter, number>;
  nightsCount: number;
  onOpenTripPlanner?: () => void;
  onOpenBookingsDashboard?: () => void;
}

const CATEGORY_ICON_MAP: Record<
  BookingCategory,
  React.ComponentType<{ className?: string }>
> = {
  accommodation: BedDouble,
  transport: Car,
  'tours-safaris': Compass,
  restaurants: Utensils,
  adventure: Mountain,
  wildlife: Binoculars,
  attractions: MapPin,
  culture: Landmark,
  events: Building2,
  wellness: Sparkles,
};

const QUICK_FILTERS: { key: QuickFilterKey; label: string }[] = [
  { key: 'top-rated', label: 'Top Rated' },
  { key: 'budget-friendly', label: 'Budget-Friendly' },
  { key: 'luxury', label: 'Luxury' },
  { key: 'free-cancellation', label: 'Free Cancellation' },
];

export const HeroSearchSection: React.FC<HeroSearchSectionProps> = ({
  activeCategory,
  onSelectCategory,
  search,
  onUpdateSearch,
  activeQuickFilters,
  onToggleQuickFilter,
  onClearFilters,
  categoryCounts,
  nightsCount,
  onOpenTripPlanner,
  onOpenBookingsDashboard,
}) => {
  const [activeMobilePillar, setActiveMobilePillar] = useState<
    'discover' | 'plan' | 'book'
  >('discover');
  const [isDestOpen, setIsDestOpen] = useState(false);
  const destDropdownRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!isDestOpen) return;

    const handleOutsideClick = (event: MouseEvent | TouchEvent) => {
      if (
        destDropdownRef.current &&
        !destDropdownRef.current.contains(event.target as Node)
      ) {
        setIsDestOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsDestOpen(false);
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('touchstart', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('touchstart', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isDestOpen]);

  const handleSelectDestination = (city: CityFilter) => {
    onUpdateSearch({ city });
    setIsDestOpen(false);
  };

  const renderPopularIcon = (
    dest: (typeof POPULAR_DESTINATIONS)[number]
  ) => {
    switch (dest) {
      case 'Livingstone':
        return <Compass className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />;
      case 'South Luangwa':
        return <Binoculars className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />;
      case 'Lusaka':
        return <Building2 className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />;
      case 'Lower Zambezi':
      case 'Siavonga':
        return <Waves className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />;
      case 'Kafue National Park':
      default:
        return <Trees className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />;
    }
  };

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkCategoryScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 6);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 6);
  };

  useEffect(() => {
    checkCategoryScroll();
    const el = scrollContainerRef.current;
    if (!el) return;
    el.addEventListener('scroll', checkCategoryScroll, { passive: true });
    window.addEventListener('resize', checkCategoryScroll);
    return () => {
      el.removeEventListener('scroll', checkCategoryScroll);
      window.removeEventListener('resize', checkCategoryScroll);
    };
  }, []);

  const handleScrollCategories = (direction: 'left' | 'right') => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const scrollAmount = direction === 'left' ? -280 : 280;
    el.scrollBy({ left: scrollAmount, behavior: 'smooth' });
  };

  const handleCategoryClick = (
    category: CategoryFilter,
    event?: React.MouseEvent<HTMLButtonElement>
  ) => {
    onSelectCategory(category);
    if (event?.currentTarget) {
      event.currentTarget.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
    }
  };

  const hasActiveFilters =
    search.city !== 'All Zambia' ||
    search.query.trim().length > 0 ||
    activeQuickFilters.length > 0 ||
    activeCategory !== 'all';

  return (
    <section id="top" className="no-print bg-white border-b border-black/[0.06]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-3 sm:pt-6 pb-8">
        {/* Mobile Three-Pillar Compact Bar (above YOUR GATEWAY TO ZAMBIA, outside the hero picture) */}
        {(onOpenTripPlanner || onOpenBookingsDashboard) && (
          <nav
            aria-label="ZambiaWay travel pillars"
            className="sm:hidden grid grid-cols-3 gap-1.5 bg-[#F8F9F4] rounded-xl p-1 mb-3"
          >
            <button
              type="button"
              aria-pressed={activeMobilePillar === 'discover'}
              onClick={() => {
                setActiveMobilePillar('discover');
                document
                  .getElementById('catalog-section')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={`min-w-0 flex items-center justify-center gap-1 py-2 px-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D583C] ${
                activeMobilePillar === 'discover'
                  ? 'bg-[#1D583C] text-white'
                  : 'bg-white/80 text-[#184530] hover:bg-white'
              }`}
            >
              <Compass className="w-3.5 h-3.5 shrink-0" strokeWidth={1.9} />
              <span className="truncate">Discover</span>
            </button>

            <button
              type="button"
              aria-pressed={activeMobilePillar === 'plan'}
              onClick={() => {
                setActiveMobilePillar('plan');
                onOpenTripPlanner?.();
              }}
              className={`min-w-0 flex items-center justify-center gap-1 py-2 px-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D583C] ${
                activeMobilePillar === 'plan'
                  ? 'bg-[#1D583C] text-white'
                  : 'bg-white/80 text-[#184530] hover:bg-white'
              }`}
            >
              <Luggage className="w-3.5 h-3.5 shrink-0" strokeWidth={1.9} />
              <span className="truncate">Plan Trip</span>
            </button>

            <button
              type="button"
              aria-pressed={activeMobilePillar === 'book'}
              onClick={() => {
                setActiveMobilePillar('book');
                onOpenBookingsDashboard?.();
              }}
              className={`min-w-0 flex items-center justify-center gap-1 py-2 px-1.5 rounded-lg text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D583C] ${
                activeMobilePillar === 'book'
                  ? 'bg-[#1D583C] text-white'
                  : 'bg-white/80 text-[#184530] hover:bg-white'
              }`}
            >
              <CalendarCheck className="w-3.5 h-3.5 shrink-0" strokeWidth={1.9} />
              <span className="truncate">Book Trip</span>
            </button>
          </nav>
        )}

        {/* Hero Banner */}
        <div className="relative rounded-2xl overflow-hidden bg-[#002B11] min-h-[260px] sm:min-h-[300px] flex flex-col justify-end">
          <img
            src={HERO_IMAGE_PATH}
            alt="Victoria Falls Mosi-oa-Tunya at golden hour in Livingstone, Zambia"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#001A0A]/90 via-[#002B11]/55 to-[#002B11]/30"
            aria-hidden="true"
          />

          <div className="relative z-10 px-5 sm:px-10 pt-8 pb-10 sm:pt-10 sm:pb-12 text-center max-w-3xl mx-auto">
            <p className="text-xs sm:text-[13px] font-semibold tracking-[0.14em] text-[#34E0A1] mb-2.5">
              YOUR GATEWAY TO ZAMBIA
            </p>
            <h1 className="text-[28px] sm:text-4xl lg:text-[42px] font-display font-extrabold text-white tracking-tight leading-[1.12] [text-wrap:balance]">
              Plan &amp; Book Your Complete Trip in One Place.
            </h1>
            <p className="mt-3.5 text-sm sm:text-base text-white/90 max-w-2xl mx-auto leading-relaxed">
              Find and book verified accommodation, transport, safaris, restaurants, attractions and unforgettable experiences across Zambia—all in one Trip Bill.
            </p>
          </div>
        </div>

        {/* Search Bar Card */}
        <div className="-mt-6 relative z-20 max-w-6xl mx-auto">
          <div className="bg-white rounded-2xl shadow-lg border border-black/[0.08] p-3 sm:p-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center">
              {/* Destination City Searchable Dropdown */}
              <div ref={destDropdownRef} className="lg:col-span-3 relative">
                <button
                  type="button"
                  id="city-select"
                  aria-haspopup="listbox"
                  aria-expanded={isDestOpen}
                  onClick={() => setIsDestOpen((open) => !open)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl bg-[#F2F2F2]/80 text-left transition-shadow cursor-pointer focus:outline-none ${
                    isDestOpen ? 'ring-2 ring-[#00AA6C]' : 'focus-visible:ring-2 focus-visible:ring-[#00AA6C]'
                  }`}
                >
                  <MapPin className="w-4 h-4 text-[#00AA6C] shrink-0" />
                  <div className="min-w-0 flex-1">
                    <span className="block text-[11px] font-semibold text-[#002B11]/60 leading-none mb-1">
                      Destination
                    </span>
                    <span className="block text-sm font-semibold text-[#002B11] truncate">
                      {search.city}
                    </span>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-[#002B11]/60 shrink-0 transition-transform duration-150 ${
                      isDestOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isDestOpen && (
                  <div
                    role="listbox"
                    aria-label="Zambia destinations"
                    className="absolute left-0 right-0 sm:right-auto sm:w-[350px] mt-2 z-50 bg-white rounded-xl shadow-xl border border-black/10 overflow-hidden"
                  >
                    <div className="max-h-[380px] sm:max-h-[420px] overflow-y-auto thin-scrollbar">
                      {/* 1. All Zambia Default / Reset Option */}
                      <div className="p-1.5">
                        <button
                          type="button"
                          role="option"
                          aria-selected={search.city === 'All Zambia'}
                          onClick={() => handleSelectDestination('All Zambia')}
                          className={`w-full px-3 py-2.5 rounded-lg text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                            search.city === 'All Zambia'
                              ? 'bg-[#34E0A1]/20 text-[#002B11] font-bold'
                              : 'text-[#002B11] font-semibold hover:bg-[#F2F2F2]'
                          }`}
                        >
                          <span className="inline-flex items-center gap-2 min-w-0">
                            <Globe className="w-4 h-4 text-[#00AA6C] shrink-0" />
                            <span className="truncate">All Zambia</span>
                          </span>
                          {search.city === 'All Zambia' && (
                            <Check className="w-4 h-4 text-[#00AA6C] shrink-0" />
                          )}
                        </button>
                      </div>

                      <div className="border-t border-black/[0.08]" />

                      {/* 2. POPULAR DESTINATIONS */}
                      <div className="px-3 pt-3 pb-3">
                        <div className="px-0.5 pb-2 text-[11px] font-bold uppercase tracking-[0.08em] text-[#002B11]">
                          POPULAR DESTINATIONS
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          {POPULAR_DESTINATIONS.map((destination) => {
                            const isSelected = search.city === destination;
                            return (
                              <button
                                key={`popular-${destination}`}
                                type="button"
                                role="option"
                                aria-selected={isSelected}
                                onClick={() => handleSelectDestination(destination)}
                                className={`px-2.5 py-2 rounded-lg border text-left text-xs flex items-center justify-between gap-1.5 transition-colors cursor-pointer ${
                                  isSelected
                                    ? 'bg-[#34E0A1]/22 border-[#00AA6C] text-[#002B11] font-bold'
                                    : 'bg-[#F2F2F2]/75 border-black/[0.06] text-[#002B11]/90 font-medium hover:bg-[#E7F4EC] hover:border-[#00AA6C]/35'
                                }`}
                              >
                                <span className="inline-flex items-center gap-1.5 min-w-0">
                                  {renderPopularIcon(destination)}
                                  <span className="truncate">{destination}</span>
                                </span>
                                {isSelected && (
                                  <Check className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
                                )}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      <div className="border-t border-black/[0.08]" />

                      {/* 3. CITIES & TOWNS */}
                      <div className="py-1.5">
                        <div className="px-3.5 pt-2 pb-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#002B11]">
                          CITIES &amp; TOWNS
                        </div>
                        {CITIES_AND_TOWNS_DESTINATIONS.map((city) => {
                          const isSelected = search.city === city;
                          return (
                            <button
                              key={`city-${city}`}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => handleSelectDestination(city)}
                              className={`w-full px-3.5 py-2 text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#34E0A1]/20 text-[#002B11] font-bold'
                                  : 'text-[#002B11]/85 font-medium hover:bg-[#F2F2F2] hover:text-[#002B11]'
                              }`}
                            >
                              <span className="truncate">{city}</span>
                              {isSelected && (
                                <Check className="w-4 h-4 text-[#00AA6C] shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>

                      <div className="border-t border-black/[0.08]" />

                      {/* 4. PARKS & NATURAL DESTINATIONS */}
                      <div className="py-1.5">
                        <div className="px-3.5 pt-2 pb-1 text-[11px] font-bold uppercase tracking-[0.08em] text-[#002B11]">
                          PARKS &amp; NATURAL DESTINATIONS
                        </div>
                        {PARKS_AND_NATURAL_DESTINATIONS.map((park) => {
                          const isSelected = search.city === park;
                          return (
                            <button
                              key={`park-${park}`}
                              type="button"
                              role="option"
                              aria-selected={isSelected}
                              onClick={() => handleSelectDestination(park)}
                              className={`w-full px-3.5 py-2 text-left text-xs sm:text-sm flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                                isSelected
                                  ? 'bg-[#34E0A1]/20 text-[#002B11] font-bold'
                                  : 'text-[#002B11]/85 font-medium hover:bg-[#F2F2F2] hover:text-[#002B11]'
                              }`}
                            >
                              <span className="truncate">{park}</span>
                              {isSelected && (
                                <Check className="w-4 h-4 text-[#00AA6C] shrink-0" />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Check-in / Check-out Dates */}
              <div className="lg:col-span-4 grid grid-cols-2 gap-2 px-3 py-2 rounded-xl bg-[#F2F2F2]/80 focus-within:ring-2 focus-within:ring-[#00AA6C]">
                <div className="min-w-0">
                  <label
                    htmlFor="checkin-date"
                    className="flex items-center gap-1 text-[11px] font-semibold text-[#002B11]/60 leading-none mb-1"
                  >
                    <Calendar className="w-3 h-3 text-[#00AA6C]" />
                    Check-in
                  </label>
                  <input
                    id="checkin-date"
                    type="date"
                    value={search.checkIn}
                    onChange={(e) => {
                      const nextCheckIn = e.target.value;
                      onUpdateSearch({
                        checkIn: nextCheckIn,
                        checkOut:
                          nextCheckIn >= search.checkOut
                            ? nextCheckIn
                            : search.checkOut,
                      });
                    }}
                    className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#002B11] focus:outline-none tabular-nums"
                  />
                </div>
                <div className="min-w-0 border-l border-black/10 pl-2">
                  <label
                    htmlFor="checkout-date"
                    className="flex items-center justify-between text-[11px] font-semibold text-[#002B11]/60 leading-none mb-1"
                  >
                    <span>Check-out</span>
                    <span className="font-mono text-[#00AA6C] tabular-nums">
                      {nightsCount}n
                    </span>
                  </label>
                  <input
                    id="checkout-date"
                    type="date"
                    min={search.checkIn}
                    value={search.checkOut}
                    onChange={(e) =>
                      onUpdateSearch({ checkOut: e.target.value })
                    }
                    className="w-full bg-transparent text-xs sm:text-sm font-semibold text-[#002B11] focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              {/* Guests Stepper */}
              <div className="lg:col-span-2 flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F2F2F2]/80">
                <div className="flex items-center gap-2 min-w-0">
                  <Users className="w-4 h-4 text-[#00AA6C] shrink-0" />
                  <div>
                    <span className="block text-[11px] font-semibold text-[#002B11]/60 leading-none mb-0.5">
                      Guests
                    </span>
                    <span className="text-sm font-semibold text-[#002B11] tabular-nums">
                      {search.guests}
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Decrease guests"
                    onClick={() =>
                      onUpdateSearch({ guests: Math.max(1, search.guests - 1) })
                    }
                    className="w-7 h-7 rounded-full bg-white border border-black/10 flex items-center justify-center text-[#002B11] hover:border-[#00AA6C] transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Increase guests"
                    onClick={() =>
                      onUpdateSearch({
                        guests: Math.min(20, search.guests + 1),
                      })
                    }
                    className="w-7 h-7 rounded-full bg-white border border-black/10 flex items-center justify-center text-[#002B11] hover:border-[#00AA6C] transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Keyword Search */}
              <div className="lg:col-span-3 flex items-center gap-2 px-3 py-2.5 rounded-xl bg-[#F2F2F2]/80 focus-within:ring-2 focus-within:ring-[#00AA6C]">
                <Search className="w-4 h-4 text-[#002B11]/55 shrink-0" />
                <div className="min-w-0 flex-1">
                  <label
                    htmlFor="keyword-search"
                    className="block text-[11px] font-semibold text-[#002B11]/60 leading-none mb-1"
                  >
                    Search Directory
                  </label>
                  <input
                    id="keyword-search"
                    type="text"
                    value={search.query}
                    onChange={(e) => onUpdateSearch({ query: e.target.value })}
                    placeholder="Lodge, 4x4 hire, spa, rafting..."
                    className="w-full bg-transparent text-sm font-medium text-[#002B11] placeholder:text-[#002B11]/40 focus:outline-none"
                  />
                </div>
                {search.query && (
                  <button
                    type="button"
                    aria-label="Clear search text"
                    onClick={() => onUpdateSearch({ query: '' })}
                    className="text-[#002B11]/50 hover:text-[#002B11] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* 10-Category Tourism Directory Horizontally Scrollable Filter Bar */}
            <div className="mt-3.5 pt-3.5 border-t border-black/[0.06] relative flex items-center">
              {/* Left Scroll Button */}
              {canScrollLeft && (
                <button
                  type="button"
                  onClick={() => handleScrollCategories('left')}
                  aria-label="Scroll categories left"
                  className="hidden md:flex absolute -left-3.5 z-30 w-8 h-8 rounded-full bg-white shadow-md border border-black/10 items-center justify-center text-[#002B11] hover:bg-[#F2F2F2] hover:border-[#00AA6C] transition-all cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              )}

              {/* Edge Gradient Overlays */}
              {canScrollLeft && (
                <div
                  className="pointer-events-none absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-white via-white/80 to-transparent z-20"
                  aria-hidden="true"
                />
              )}
              {canScrollRight && (
                <div
                  className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white via-white/80 to-transparent z-20"
                  aria-hidden="true"
                />
              )}

              <div
                ref={scrollContainerRef}
                role="tablist"
                aria-label="Tourism Directory Categories"
                className="flex-1 overflow-x-auto no-scrollbar scroll-smooth flex items-center gap-2.5 py-1 px-0.5"
              >
                {/* 1. All Categories (Selected by default) */}
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === 'all'}
                  onClick={(e) => handleCategoryClick('all', e)}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C] ${
                    activeCategory === 'all'
                      ? 'bg-[#002B11] border-[#002B11] text-white shadow-xs'
                      : 'bg-[#F2F2F2]/85 border-black/[0.06] text-[#002B11]/85 hover:bg-[#E7ECE9] hover:text-[#002B11]'
                  }`}
                >
                  <LayoutGrid
                    className={`w-3.5 h-3.5 shrink-0 ${
                      activeCategory === 'all' ? 'text-[#34E0A1]' : 'text-[#00AA6C]'
                    }`}
                  />
                  <span>All Categories</span>
                </button>

                {/* Specific Directory Categories in Order (excluding Adventure, Wildlife, and Events & MICE) */}
                {DIRECTORY_CATEGORIES.filter(
                  (cat) =>
                    cat.id !== 'adventure' &&
                    cat.id !== 'wildlife' &&
                    cat.id !== 'events'
                ).map((cat) => {
                  const Icon = CATEGORY_ICON_MAP[cat.id];
                  const isSelected = activeCategory === cat.id;
                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      title={cat.scopeDescription}
                      onClick={(e) => handleCategoryClick(cat.id, e)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold border transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C] ${
                        isSelected
                          ? 'bg-[#002B11] border-[#002B11] text-white shadow-xs'
                          : 'bg-[#F2F2F2]/85 border-black/[0.06] text-[#002B11]/85 hover:bg-[#E7ECE9] hover:text-[#002B11]'
                      }`}
                    >
                      <Icon
                        className={`w-3.5 h-3.5 shrink-0 ${
                          isSelected ? 'text-[#34E0A1]' : 'text-[#00AA6C]'
                        }`}
                      />
                      <span>{cat.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              {/* Right Scroll Button */}
              {canScrollRight && (
                <button
                  type="button"
                  onClick={() => handleScrollCategories('right')}
                  aria-label="Scroll categories right"
                  className="hidden md:flex absolute -right-3.5 z-30 w-8 h-8 rounded-full bg-white shadow-md border border-black/10 items-center justify-center text-[#002B11] hover:bg-[#F2F2F2] hover:border-[#00AA6C] transition-all cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
