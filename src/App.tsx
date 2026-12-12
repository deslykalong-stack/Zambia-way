import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUpDown, CheckCircle2, MapPin } from 'lucide-react';
import { AiTravelChatModal } from './components/AiTravelChatModal';
import {
  BookingsDashboardPage,
  BookingsDashboardSection,
} from './components/BookingsDashboardPage';
import { CheckoutInvoiceModal } from './components/CheckoutInvoiceModal';
import { DestinationHubPage } from './components/DestinationHubPage';
import {
  DestinationModal,
  DiscoveryDetailModal,
  FooterInfoModal,
  FooterInfoTopic,
  ForumThreadModal,
  SeeAllModal,
} from './components/DiscoveryModals';
import {
  DiscoverySections,
  SeeAllSectionType,
} from './components/DiscoverySections';
import { DownloadModal } from './components/DownloadModal';
import { HeroSearchSection } from './components/HeroSearchSection';
import { ListingCard } from './components/ListingCard';
import { BestZambiaRestaurantsPage } from './components/BestZambiaRestaurantsPage';
import { ListingDetailModal } from './components/ListingDetailModal';
import { PlacesToStayPage } from './components/PlacesToStayPage';
import { RestaurantDetailModal } from './components/RestaurantDetailModal';
import { RestaurantsPage } from './components/RestaurantsPage';
import { SavedFavouritesModal } from './components/SavedFavouritesModal';
import { SignInModal, TravelerProfile } from './components/SignInModal';
import { SiteFooter } from './components/SiteFooter';
import { NavActionId, TopBar } from './components/TopBar';
import { TopThingsToDoPage } from './components/TopThingsToDoPage';
import { TransportServicesPage } from './components/TransportServicesPage';
import { TripBillSidebar } from './components/TripBillSidebar';
import {
  TripPlanWorkspacePage,
  TripWorkspaceTab,
} from './components/TripPlanWorkspacePage';
import {
  CATALOG_LISTINGS,
  CATEGORY_LABELS,
  DIRECTORY_CATEGORIES,
  PROMO_CODES,
} from './data/catalog';
import {
  DestinationHighlight,
  DiscoveryItem,
  EssentialsFilterId,
  ForumDiscussion,
} from './data/discoveryData';
import {
  RestaurantCollectionId,
  RestaurantDestinationName,
  RestaurantEntry,
} from './data/restaurantsData';
import { HeaderCategoryPreset } from './data/topAttractionsData';
import {
  BookingCategory,
  BookingWorkflowStatus,
  CategoryFilter,
  CityFilter,
  CoordinatedBookingRequest,
  CustomTripExpense,
  Listing,
  ListingCity,
  PromoCodeState,
  QuickFilterKey,
  SavedTripPlan,
  SearchCriteria,
  SupplierBookingItem,
  TravelerDetails,
  TripItem,
  TripPlannerMeta,
  ZAMBIA_DESTINATIONS,
} from './types/booking';
import {
  estimateAvailabilityStatus,
  mapCategoryToPillarGroup,
} from './utils/destinationMatcher';

import {
  compareByHighestRated,
  compareByMostReviewed,
  compareByPriceAvailableAndMostReviewed,
  hasAvailablePrice,
} from './utils/sorting';

type SortOption =
  | 'price-available-most-reviewed'
  | 'most-reviewed'
  | 'rating'
  | 'recommended'
  | 'az'
  | 'za'
  | 'price-asc'
  | 'price-desc';
type ActivePageView =
  | 'home'
  | 'destination-hub'
  | 'trip-planner'
  | 'bookings-dashboard'
  | 'top-things-to-do'
  | 'places-to-stay'
  | 'restaurants-destinations'
  | 'restaurants'
  | 'transport';

const STORAGE_KEY = 'zambiaway_trip_bill_v2';
const FAVOURITES_STORAGE_KEY = 'zambiaway_favourites_v1';
const PROFILE_STORAGE_KEY = 'zambiaway_traveler_profile_v1';
const TRIP_META_STORAGE_KEY = 'zambiaway_trip_meta_v1';
const CUSTOM_EXPENSES_STORAGE_KEY = 'zambiaway_custom_expenses_v1';
const SAVED_TRIPS_STORAGE_KEY = 'zambiaway_saved_trips_v1';
const BOOKINGS_STORAGE_KEY = 'zambiaway_bookings_v1';

const calculateNights = (checkIn: string, checkOut: string): number => {
  const start = new Date(checkIn);
  const end = new Date(checkOut);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime())) return 1;
  const diffDays = Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24));
  return Math.max(1, Math.min(30, diffDays));
};

const createCartId = () =>
  `trip-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

const recomputeBookingRequest = (
  req: CoordinatedBookingRequest
): CoordinatedBookingRequest => {
  const activeItems = req.supplierItems.filter(
    (item) => item.bookingStatus !== 'Booking Cancelled'
  );
  const customTotal = req.customExpenses.reduce(
    (sum, exp) => sum + exp.unitPrice * exp.quantity,
    0
  );
  const netAdjustment = customTotal + req.taxAmount - req.discountAmount;

  if (activeItems.length === 0) {
    return {
      ...req,
      lastUpdatedAt: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      quotedTotal: null,
      confirmedTotal: null,
      totalPaid: 0,
      outstandingBalance: 0,
      overallStatus: 'Booking Cancelled',
    };
  }

  const hasAnyQuote = activeItems.some((i) => i.quotedAmount !== null);
  const hasAnyConfirmed = activeItems.some((i) => i.confirmedAmount !== null);

  const quotedItemsSum = activeItems.reduce(
    (sum, i) => sum + (i.quotedAmount ?? i.estimatedAmount),
    0
  );
  const confirmedItemsSum = activeItems.reduce(
    (sum, i) => sum + (i.confirmedAmount ?? i.quotedAmount ?? i.estimatedAmount),
    0
  );

  const quotedTotal = hasAnyQuote
    ? Number(Math.max(0, quotedItemsSum + netAdjustment).toFixed(2))
    : null;
  const confirmedTotal = hasAnyConfirmed
    ? Number(Math.max(0, confirmedItemsSum + netAdjustment).toFixed(2))
    : null;

  const paidItemsSum = activeItems.reduce((sum, i) => sum + i.amountPaid, 0);
  const allActivePaid = activeItems.every((i) => i.amountPaid > 0);
  const effectiveTarget = confirmedTotal ?? quotedTotal ?? req.estimatedTotal;

  const totalPaid = allActivePaid
    ? Number(Math.max(0, paidItemsSum + netAdjustment).toFixed(2))
    : Number(paidItemsSum.toFixed(2));
  const outstandingBalance = Number(
    Math.max(0, effectiveTarget - totalPaid).toFixed(2)
  );

  let overallStatus: BookingWorkflowStatus = 'Request Submitted';
  if (activeItems.every((i) => i.bookingStatus === 'Booking Confirmed')) {
    overallStatus = 'Booking Confirmed';
  } else if (
    activeItems.every(
      (i) =>
        i.bookingStatus === 'Payment Received' ||
        i.bookingStatus === 'Booking Confirmed'
    )
  ) {
    overallStatus = 'Payment Received';
  } else if (
    activeItems.some((i) => i.bookingStatus === 'Awaiting Customer Payment')
  ) {
    overallStatus = 'Awaiting Customer Payment';
  } else if (activeItems.some((i) => i.bookingStatus === 'Quotation Ready')) {
    overallStatus = 'Quotation Ready';
  } else if (
    activeItems.some(
      (i) => i.bookingStatus === 'Awaiting Supplier Confirmation'
    )
  ) {
    overallStatus = 'Awaiting Supplier Confirmation';
  }

  return {
    ...req,
    lastUpdatedAt: new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    }),
    quotedTotal,
    confirmedTotal,
    totalPaid,
    outstandingBalance,
    overallStatus,
  };
};

const resolveListingCity = (location: string): ListingCity => {
  const lower = location.toLowerCase();
  if (lower.includes('south luangwa')) return 'South Luangwa';
  if (lower.includes('livingstone')) return 'Livingstone';
  if (lower.includes('lusaka')) return 'Lusaka';
  if (lower.includes('lower zambezi') || lower.includes('chiawa')) return 'Lower Zambezi';
  if (lower.includes('liuwa')) return 'Liuwa Plain National Park';
  if (lower.includes('bangweulu') || lower.includes('samfya')) return 'Samfya';
  if (lower.includes('shiwa') || lower.includes('kapishya')) return 'Kapishya Hot Springs';
  const exact = ZAMBIA_DESTINATIONS.find((dest) => lower.includes(dest.toLowerCase()));
  return exact ?? 'Livingstone';
};

export default function App() {
  const [activePage, setActivePage] = useState<ActivePageView>('home');
  const [placesToStayResetKey, setPlacesToStayResetKey] = useState<number>(0);
  const [restaurantsResetKey, setRestaurantsResetKey] = useState<number>(0);
  const [transportResetKey, setTransportResetKey] = useState<number>(0);
  const [topThingsToDoResetKey, setTopThingsToDoResetKey] = useState<number>(0);
  const [selectedAttractionCategory, setSelectedAttractionCategory] =
    useState<HeaderCategoryPreset>('Attractions');
  const [selectedRestaurantDestination, setSelectedRestaurantDestination] =
    useState<RestaurantDestinationName | null>(null);
  const [selectedRestaurantCollection, setSelectedRestaurantCollection] =
    useState<RestaurantCollectionId | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [activeQuickFilters, setActiveQuickFilters] = useState<QuickFilterKey[]>([]);
  const [sortBy, setSortBy] = useState<SortOption>(
    'price-available-most-reviewed'
  );
  const [isDirectoryForceOpen, setIsDirectoryForceOpen] = useState<boolean>(false);
  const [search, setSearch] = useState<SearchCriteria>({
    city: 'All Zambia',
    checkIn: '2026-12-10',
    checkOut: '2026-12-13',
    guests: 2,
    query: '',
  });

  const [tripItems, setTripItems] = useState<TripItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [favouriteIds, setFavouriteIds] = useState<Set<string>>(() => {
    try {
      const saved = localStorage.getItem(FAVOURITES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return new Set(parsed);
      }
    } catch {
      // Ignore storage errors
    }
    return new Set();
  });

  const [promo, setPromo] = useState<PromoCodeState | null>(null);
  const [taxRatePercent, setTaxRatePercent] = useState<number>(10);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState<boolean>(false);
  const [isMobileBillOpen, setIsMobileBillOpen] = useState<boolean>(false);
  const [selectedListing, setSelectedListing] = useState<Listing | null>(null);
  const [selectedRestaurant, setSelectedRestaurant] =
    useState<RestaurantEntry | null>(null);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Discovery homepage & modal states
  const [activeEssential, setActiveEssential] =
    useState<EssentialsFilterId>('travelers-choice');
  const [selectedDiscoveryItem, setSelectedDiscoveryItem] =
    useState<DiscoveryItem | null>(null);
  const [seeAllSection, setSeeAllSection] = useState<SeeAllSectionType | null>(null);
  const [selectedForumThread, setSelectedForumThread] =
    useState<ForumDiscussion | null>(null);
  const [selectedDestination, setSelectedDestination] =
    useState<DestinationHighlight | null>(null);
  const [footerInfoTopic, setFooterInfoTopic] = useState<FooterInfoTopic | null>(null);
  const [isFavouritesModalOpen, setIsFavouritesModalOpen] = useState<boolean>(false);
  const [isDownloadModalOpen, setIsDownloadModalOpen] = useState<boolean>(false);
  const [isAiChatModalOpen, setIsAiChatModalOpen] = useState<boolean>(false);
  const [isSignInModalOpen, setIsSignInModalOpen] = useState<boolean>(false);
  const [signedInUser, setSignedInUser] = useState<TravelerProfile | null>(() => {
    try {
      const saved = localStorage.getItem(PROFILE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (
          parsed &&
          typeof parsed.fullName === 'string' &&
          typeof parsed.email === 'string'
        ) {
          return parsed as TravelerProfile;
        }
      }
    } catch {
      // Ignore storage errors
    }
    return null;
  });
  const [currency, setCurrency] = useState<string>('USD');
  const [country, setCountry] = useState<string>('Zambia');

  // Three-Pillar Platform States (Destination Hub, Trip Planner Workspace, Coordinated Bookings)
  const [activeDestinationHub, setActiveDestinationHub] =
    useState<string>('Livingstone');
  const [tripWorkspaceTab, setTripWorkspaceTab] =
    useState<TripWorkspaceTab>('itinerary');
  const [tripWorkspaceResetKey, setTripWorkspaceResetKey] = useState<number>(0);
  const [bookingsSection, setBookingsSection] =
    useState<BookingsDashboardSection>('all');
  const [bookingsResetKey, setBookingsResetKey] = useState<number>(0);

  const [tripMeta, setTripMeta] = useState<TripPlannerMeta>(() => {
    try {
      const saved = localStorage.getItem(TRIP_META_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.destination === 'string') {
          return parsed as TripPlannerMeta;
        }
      }
    } catch {
      // Ignore storage errors
    }
    return {
      startingLocation: 'Lusaka',
      destination: 'Livingstone',
      arrivalDate: '2026-12-10',
      departureDate: '2026-12-13',
      adults: 2,
      children: 0,
      tripName: 'My Trip to Livingstone',
      notes: '',
    };
  });

  const [customExpenses, setCustomExpenses] = useState<CustomTripExpense[]>(() => {
    try {
      const saved = localStorage.getItem(CUSTOM_EXPENSES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [savedTrips, setSavedTrips] = useState<SavedTripPlan[]>(() => {
    try {
      const saved = localStorage.getItem(SAVED_TRIPS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [bookingRequests, setBookingRequests] = useState<
    CoordinatedBookingRequest[]
  >(() => {
    try {
      const saved = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tripItems));
    } catch {
      // Ignore storage errors
    }
  }, [tripItems]);

  useEffect(() => {
    try {
      localStorage.setItem(
        FAVOURITES_STORAGE_KEY,
        JSON.stringify(Array.from(favouriteIds))
      );
    } catch {
      // Ignore storage errors
    }
  }, [favouriteIds]);

  useEffect(() => {
    try {
      if (signedInUser) {
        localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(signedInUser));
      } else {
        localStorage.removeItem(PROFILE_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [signedInUser]);

  useEffect(() => {
    try {
      localStorage.setItem(TRIP_META_STORAGE_KEY, JSON.stringify(tripMeta));
    } catch {
      // Ignore storage errors
    }
  }, [tripMeta]);

  useEffect(() => {
    try {
      localStorage.setItem(
        CUSTOM_EXPENSES_STORAGE_KEY,
        JSON.stringify(customExpenses)
      );
    } catch {
      // Ignore storage errors
    }
  }, [customExpenses]);

  useEffect(() => {
    try {
      localStorage.setItem(SAVED_TRIPS_STORAGE_KEY, JSON.stringify(savedTrips));
    } catch {
      // Ignore storage errors
    }
  }, [savedTrips]);

  useEffect(() => {
    try {
      localStorage.setItem(
        BOOKINGS_STORAGE_KEY,
        JSON.stringify(bookingRequests)
      );
    } catch {
      // Ignore storage errors
    }
  }, [bookingRequests]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2600);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const nightsCount = useMemo(
    () =>
      activePage === 'trip-planner'
        ? calculateNights(tripMeta.arrivalDate, tripMeta.departureDate)
        : calculateNights(search.checkIn, search.checkOut),
    [
      activePage,
      tripMeta.arrivalDate,
      tripMeta.departureDate,
      search.checkIn,
      search.checkOut,
    ]
  );

  // Show Discovery homepage by default; transition to Bookable Directory when explicit search query is entered or explicitly opened
  const showBookingDirectory =
    search.query.trim().length > 0 || isDirectoryForceOpen;

  // Filter listings matching city, keyword query, and quick-filters
  const baseFilteredListings = useMemo(() => {
    const q = search.query.trim().toLowerCase();
    return CATALOG_LISTINGS.filter((listing) => {
      if (search.city !== 'All Zambia') {
        const matchesCity =
          search.city === 'South Luangwa National Park (Mfuwe)'
            ? listing.city === 'South Luangwa' ||
              listing.city === 'South Luangwa National Park (Mfuwe)'
            : search.city === 'Victoria Falls (Zambia side)' ||
                search.city === 'Mosi-oa-Tunya National Park'
              ? listing.city === 'Livingstone'
              : listing.city === search.city;
        if (!matchesCity) return false;
      }
      if (
        activeQuickFilters.length > 0 &&
        !activeQuickFilters.every((key) => listing.tags.includes(key))
      ) {
        return false;
      }
      if (q) {
        const haystack = [
          listing.title,
          listing.subtitle,
          listing.subcategory,
          listing.city,
          listing.neighborhood,
          listing.cuisine || '',
          listing.routeSummary || '',
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [search.city, search.query, activeQuickFilters]);

  const categoryCounts = useMemo<Record<CategoryFilter, number>>(() => {
    const counts: Record<CategoryFilter, number> = {
      all: baseFilteredListings.length,
      accommodation: 0,
      transport: 0,
      'tours-safaris': 0,
      restaurants: 0,
      adventure: 0,
      wildlife: 0,
      attractions: 0,
      culture: 0,
      events: 0,
      wellness: 0,
    };
    for (const item of baseFilteredListings) {
      counts[item.category] += 1;
    }
    return counts;
  }, [baseFilteredListings]);

  const displayedListings = useMemo(() => {
    const filtered =
      activeCategory === 'all'
        ? baseFilteredListings
        : baseFilteredListings.filter((l) => l.category === activeCategory);

    const copy = [...filtered];
    if (sortBy === 'price-available-most-reviewed') {
      copy.sort((a, b) =>
        compareByPriceAvailableAndMostReviewed(
          {
            reviewCount: a.reviewCount,
            rating: a.rating,
            name: a.title,
            hasPrice: hasAvailablePrice(a.basePrice),
          },
          {
            reviewCount: b.reviewCount,
            rating: b.rating,
            name: b.title,
            hasPrice: hasAvailablePrice(b.basePrice),
          }
        )
      );
    } else if (sortBy === 'most-reviewed') {
      copy.sort((a, b) =>
        compareByMostReviewed(
          { reviewCount: a.reviewCount, rating: a.rating, name: a.title },
          { reviewCount: b.reviewCount, rating: b.rating, name: b.title }
        )
      );
    } else if (sortBy === 'rating') {
      copy.sort((a, b) =>
        compareByHighestRated(
          { reviewCount: a.reviewCount, rating: a.rating, name: a.title },
          { reviewCount: b.reviewCount, rating: b.rating, name: b.title }
        )
      );
    } else if (sortBy === 'az') {
      copy.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sortBy === 'za') {
      copy.sort((a, b) => b.title.localeCompare(a.title));
    } else if (sortBy === 'price-asc') {
      copy.sort((a, b) => a.basePrice - b.basePrice);
    } else if (sortBy === 'price-desc') {
      copy.sort((a, b) => b.basePrice - a.basePrice);
    }
    return copy;
  }, [baseFilteredListings, activeCategory, sortBy]);

  // Billing Engine Calculations (Trip Items + Custom Trip Expenses)
  const subtotal = useMemo(
    () => tripItems.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0),
    [tripItems]
  );

  const customExpensesTotal = useMemo(
    () =>
      customExpenses.reduce(
        (sum, exp) => sum + exp.unitPrice * exp.quantity,
        0
      ),
    [customExpenses]
  );

  const combinedSubtotal = subtotal + customExpensesTotal;

  const discountAmount = useMemo(() => {
    if (!promo || combinedSubtotal === 0) return 0;
    if (promo.discountType === 'percent') {
      return Number(((combinedSubtotal * promo.value) / 100).toFixed(2));
    }
    return Math.min(combinedSubtotal, promo.value);
  }, [promo, combinedSubtotal]);

  const taxableBase = Math.max(0, combinedSubtotal - discountAmount);
  const taxAmount = Number(((taxableBase * taxRatePercent) / 100).toFixed(2));
  const grandTotal = Number((taxableBase + taxAmount).toFixed(2));

  const inTripListingIds = useMemo(
    () => new Set(tripItems.map((i) => i.listingId)),
    [tripItems]
  );

  // Handlers
  const handleSelectCategory = (category: CategoryFilter) => {
    setActiveCategory(category);
    if (isDirectoryForceOpen && !search.query.trim()) {
      setIsDirectoryForceOpen(false);
    }

    switch (category) {
      case 'accommodation':
        handleOpenAccommodationPage();
        return;
      case 'transport':
        handleOpenTransportPage();
        return;
      case 'tours-safaris':
        handleOpenTopThingsToDo('Tours & Adventure');
        return;
      case 'restaurants':
        handleOpenRestaurantsPage();
        return;
      case 'culture':
        handleOpenTopThingsToDo('Museums & Heritage');
        return;
      case 'wellness':
        handleOpenTopThingsToDo('Shopping & Markets');
        return;
      case 'all':
        if (activePage !== 'home') {
          setActivePage('home');
        }
        return;
      default:
        if (activePage !== 'home') {
          setActivePage('home');
        }
        window.setTimeout(() => {
          document
            .getElementById('things-to-do-section')
            ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 60);
    }
  };

  const scrollToHomeTarget = (elementId: string) => {
    window.setTimeout(() => {
      document
        .getElementById(elementId)
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleTopBarNavigate = (action: NavActionId) => {
    switch (action) {
      case 'home':
      case 'discover-zambia':
        setActivePage('home');
        setActiveCategory('all');
        setIsDirectoryForceOpen(false);
        setSearch((prev) => ({ ...prev, query: '' }));
        window.scrollTo({ top: 0, behavior: 'smooth' });
        break;
      case 'directory':
        setActivePage('home');
        setActiveCategory('all');
        setIsDirectoryForceOpen(true);
        scrollToHomeTarget('catalog-section');
        break;
      case 'accommodation':
      case 'places-to-stay':
        handleOpenAccommodationPage();
        break;
      case 'transport':
      case 'transport-services':
        handleOpenTransportPage();
        break;
      case 'safaris':
        handleOpenTopThingsToDo('Tours & Adventure');
        break;
      case 'dining':
        handleOpenRestaurantsPage();
        break;
      case 'restaurants':
        handleBrowseAllRestaurants();
        break;
      case 'things-to-do':
      case 'things-to-do-zambia':
        handleOpenTopThingsToDo('Attractions');
        break;
      case 'popular-destinations':
        setActivePage('home');
        setIsDirectoryForceOpen(false);
        setSearch((prev) => ({ ...prev, query: '' }));
        scrollToHomeTarget('best-cities-heading');
        break;
      case 'wildlife':
        handleOpenTopThingsToDo('Nature & Parks');
        break;
      case 'cultural-heritage':
        handleOpenTopThingsToDo('Museums & Heritage');
        break;
      case 'plan-your-trip':
      case 'create-trip':
      case 'my-itinerary':
      case 'trip-bill':
        handleOpenTripPlanner('itinerary');
        break;
      case 'travel-budget':
        handleOpenTripPlanner('compare');
        break;
      case 'saved-trips':
        handleOpenTripPlanner('saved');
        break;
      case 'saved-favourites':
        setIsFavouritesModalOpen(true);
        break;
      case 'travel-information':
        setActivePage('home');
        setIsDirectoryForceOpen(false);
        setSearch((prev) => ({ ...prev, query: '' }));
        scrollToHomeTarget('travel-tips-heading');
        break;
      case 'book-your-trip':
      case 'my-bookings':
        handleOpenBookingsDashboard('all');
        break;
      case 'booking-accommodation':
        handleOpenBookingsDashboard('accommodation');
        break;
      case 'booking-transport':
        handleOpenBookingsDashboard('transport');
        break;
      case 'booking-safaris':
        handleOpenBookingsDashboard('tours-safaris');
        break;
      case 'booking-restaurants':
        handleOpenBookingsDashboard('restaurants');
        break;
      case 'booking-assistance':
        handleOpenBookingsDashboard('assistance');
        break;
    }
  };

  const handleUpdateSearch = (patch: Partial<SearchCriteria>) => {
    setSearch((prev) => ({ ...prev, ...patch }));
  };

  const handleToggleQuickFilter = (key: QuickFilterKey) => {
    setActiveQuickFilters((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const handleClearFilters = () => {
    setActiveCategory('all');
    setActiveQuickFilters([]);
    setIsDirectoryForceOpen(false);
    setSearch((prev) => ({ ...prev, city: 'All Zambia', query: '' }));
  };

  const handleToggleFavourite = (id: string) => {
    setFavouriteIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        setToastMessage('Removed from saved favourites');
      } else {
        next.add(id);
        setToastMessage('Saved to your Zambia favourites');
      }
      return next;
    });
  };

  const handleAddToTrip = (newItem: Omit<TripItem, 'cartItemId'>) => {
    setTripItems((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.listingId === newItem.listingId &&
          item.configurationSummary === newItem.configurationSummary &&
          item.unitPrice === newItem.unitPrice
      );

      if (existingIndex >= 0) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: Math.min(250, updated[existingIndex].quantity + newItem.quantity),
        };
        return updated;
      }

      return [...prev, { ...newItem, cartItemId: createCartId() }];
    });

    setIsSidebarCollapsed(false);
    setToastMessage(`Added "${newItem.title}" to your Trip Bill`);
  };

  const handleAddDiscoveryItemToTrip = (
    item: DiscoveryItem,
    quantity: number,
    selectedDate: string
  ) => {
    handleAddToTrip({
      listingId: item.id,
      category: item.bookingCategory,
      title: item.title,
      city: resolveListingCity(item.location),
      imageUrl: item.imageUrl,
      unitPrice: item.estimatedPrice,
      quantity,
      unitLabel: item.unitLabel,
      configurationSummary: `${item.category} · ${selectedDate}`,
      selectedDate,
      selectedOptionName: item.category,
    });
  };

  const handleAddTopAttractionExperience = (payload: {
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
  }) => {
    handleAddToTrip({
      listingId: payload.id,
      category: payload.category,
      title: payload.title,
      city: resolveListingCity(payload.location),
      imageUrl: payload.imageUrl,
      unitPrice: payload.price,
      quantity: payload.quantity,
      unitLabel: payload.unitLabel,
      configurationSummary: `${payload.optionName} · ${payload.selectedDate}`,
      selectedDate: payload.selectedDate,
      selectedOptionName: payload.optionName,
    });
  };

  const handleQuickAddListing = (listing: Listing) => {
    if (listing.category === 'accommodation') {
      const defaultRoom = listing.roomOptions?.[0];
      const unitPrice = defaultRoom ? defaultRoom.nightlyRate : listing.basePrice;
      const roomName = defaultRoom?.name || listing.subcategory;
      handleAddToTrip({
        listingId: listing.id,
        category: listing.category,
        title: listing.title,
        city: listing.city,
        imageUrl: listing.imageUrl,
        artworkVariant: listing.artworkVariant,
        unitPrice,
        quantity: nightsCount,
        unitLabel: listing.priceUnitLabel,
        configurationSummary: `${roomName} · Check-in ${search.checkIn}`,
        selectedDate: search.checkIn,
        selectedOptionName: roomName,
      });
    } else if (listing.category === 'transport') {
      if (listing.isCarHire) {
        const defaultCar = listing.packageOptions?.[0];
        const unitPrice = defaultCar ? defaultCar.unitPrice : listing.basePrice;
        handleAddToTrip({
          listingId: listing.id,
          category: listing.category,
          title: listing.title,
          city: listing.city,
          imageUrl: listing.imageUrl,
          artworkVariant: listing.artworkVariant,
          unitPrice,
          quantity: nightsCount,
          unitLabel: listing.priceUnitLabel,
          configurationSummary: `${defaultCar?.name || listing.subcategory} · Pickup ${search.checkIn}`,
          selectedDate: search.checkIn,
          selectedOptionName: defaultCar?.name,
        });
      } else {
        const vehicles = Math.max(
          1,
          Math.ceil(search.guests / (listing.passengerCapacity || 4))
        );
        handleAddToTrip({
          listingId: listing.id,
          category: listing.category,
          title: listing.title,
          city: listing.city,
          imageUrl: listing.imageUrl,
          artworkVariant: listing.artworkVariant,
          unitPrice: listing.basePrice,
          quantity: vehicles,
          unitLabel: listing.priceUnitLabel,
          configurationSummary: `One-Way Transfer · ${listing.airportCode} ↔ ${listing.destinationShort} · ${search.checkIn}`,
          selectedDate: search.checkIn,
          selectedOptionName: 'One-Way Transfer',
          tripDirection: 'one-way',
        });
      }
    } else if (listing.category === 'restaurants') {
      const pkg = listing.packageOptions?.[0];
      const slot = listing.timeSlots?.[1] || listing.timeSlots?.[0] || '19:00';
      const unitPrice = pkg ? pkg.unitPrice : listing.basePrice;
      handleAddToTrip({
        listingId: listing.id,
        category: listing.category,
        title: listing.title,
        city: listing.city,
        imageUrl: listing.imageUrl,
        artworkVariant: listing.artworkVariant,
        unitPrice,
        quantity: search.guests,
        unitLabel: listing.priceUnitLabel,
        configurationSummary: `${pkg?.name || listing.subcategory} · ${slot} seating · ${search.checkIn}`,
        selectedDate: search.checkIn,
        selectedOptionName: pkg?.name,
        timeSlot: slot,
      });
    } else {
      const pkg = listing.packageOptions?.[0];
      const unitPrice = pkg ? pkg.unitPrice : listing.basePrice;
      handleAddToTrip({
        listingId: listing.id,
        category: listing.category,
        title: listing.title,
        city: listing.city,
        imageUrl: listing.imageUrl,
        artworkVariant: listing.artworkVariant,
        unitPrice,
        quantity: search.guests,
        unitLabel: listing.priceUnitLabel,
        configurationSummary: `${pkg?.name || listing.duration || listing.subcategory} · ${search.checkIn}`,
        selectedDate: search.checkIn,
        selectedOptionName: pkg?.name,
      });
    }
  };

  const handleUpdateQuantity = (cartItemId: string, nextQty: number) => {
    setTripItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId ? { ...item, quantity: nextQty } : item
      )
    );
  };

  const handleRemoveItem = (cartItemId: string) => {
    setTripItems((prev) => prev.filter((item) => item.cartItemId !== cartItemId));
  };

  const handleApplyPromo = (rawCode: string) => {
    const normalized = rawCode.trim().toUpperCase();
    const matched = PROMO_CODES[normalized];
    if (!matched) {
      return {
        ok: false,
        message: 'Invalid code. Try ZAMBIA10 (10% off) or VICTORIA50 ($50 off).',
      };
    }
    setPromo(matched);
    return {
      ok: true,
      message: `${matched.code} applied: ${matched.label}`,
    };
  };

  const handleLoadSampleTrip = () => {
    const stay = CATALOG_LISTINGS.find((l) => l.id === 'acc-royal-chundu')!;
    const transfer = CATALOG_LISTINGS.find((l) => l.id === 'trf-lvi-executive-4x4')!;
    const cruise = CATALOG_LISTINGS.find((l) => l.id === 'tur-zambezi-sunset-cruise')!;
    const rafting = CATALOG_LISTINGS.find((l) => l.id === 'adv-batoka-rafting')!;
    const dining = CATALOG_LISTINGS.find((l) => l.id === 'res-zambezi-boma')!;
    const spa = CATALOG_LISTINGS.find((l) => l.id === 'wel-zambezi-riverside-spa')!;

    setTripItems([
      {
        cartItemId: createCartId(),
        listingId: stay.id,
        category: 'accommodation',
        title: stay.title,
        city: stay.city,
        imageUrl: stay.imageUrl,
        unitPrice: 420,
        quantity: nightsCount,
        unitLabel: 'night',
        configurationSummary: `Riverfront Suite · Check-in ${search.checkIn}`,
        selectedDate: search.checkIn,
        selectedOptionName: 'Riverfront Suite',
      },
      {
        cartItemId: createCartId(),
        listingId: transfer.id,
        category: 'transport',
        title: transfer.title,
        city: transfer.city,
        imageUrl: transfer.imageUrl,
        unitPrice: transfer.roundTripPrice || 84,
        quantity: 1,
        unitLabel: 'vehicle',
        configurationSummary: `Round-Trip Transfer · LVI ↔ Victoria Falls · ${search.checkIn}`,
        selectedDate: search.checkIn,
        tripDirection: 'round-trip',
      },
      {
        cartItemId: createCartId(),
        listingId: cruise.id,
        category: 'tours-safaris',
        title: cruise.title,
        city: cruise.city,
        imageUrl: cruise.imageUrl,
        unitPrice: cruise.basePrice,
        quantity: search.guests,
        unitLabel: 'traveler',
        configurationSummary: `${cruise.duration} · ${search.checkIn}`,
        selectedDate: search.checkIn,
      },
      {
        cartItemId: createCartId(),
        listingId: rafting.id,
        category: 'adventure',
        title: rafting.title,
        city: rafting.city,
        imageUrl: rafting.imageUrl,
        unitPrice: rafting.basePrice,
        quantity: search.guests,
        unitLabel: 'traveler',
        configurationSummary: `${rafting.duration} · ${search.checkIn}`,
        selectedDate: search.checkIn,
      },
      {
        cartItemId: createCartId(),
        listingId: dining.id,
        category: 'restaurants',
        title: dining.title,
        city: dining.city,
        artworkVariant: dining.artworkVariant,
        unitPrice: 58,
        quantity: search.guests,
        unitLabel: 'guest',
        configurationSummary: `Signature Starlit Boma Feast · 19:00 seating · ${search.checkIn}`,
        selectedDate: search.checkIn,
        timeSlot: '19:00',
      },
      {
        cartItemId: createCartId(),
        listingId: spa.id,
        category: 'wellness',
        title: spa.title,
        city: spa.city,
        imageUrl: spa.imageUrl,
        unitPrice: 130,
        quantity: search.guests,
        unitLabel: 'guest',
        configurationSummary: `2.5-Hour Zambezi Renewal Ritual · ${search.checkIn}`,
        selectedDate: search.checkIn,
      },
    ]);
    setToastMessage('Loaded a 6-category Livingstone itinerary into your Trip Bill');
  };

  const handleToggleTopBarBill = () => {
    if (activePage !== 'home' || !showBookingDirectory || window.innerWidth < 1024) {
      setIsMobileBillOpen((v) => !v);
    } else {
      setIsSidebarCollapsed(false);
      const sidebar = document.getElementById('trip-bill-sidebar');
      sidebar?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  };

  const handleExploreSponsored = () => {
    setActiveCategory('tours-safaris');
    setIsDirectoryForceOpen(true);
    window.setTimeout(() => {
      document
        .getElementById('catalog-section')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleBrowseAllDirectory = () => {
    setIsDirectoryForceOpen(true);
    window.setTimeout(() => {
      document
        .getElementById('catalog-section')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleExploreCityListings = (cityFilter: CityFilter) => {
    setSearch((prev) => ({ ...prev, city: cityFilter }));
    setActiveCategory('all');
    setIsDirectoryForceOpen(true);
    window.setTimeout(() => {
      document
        .getElementById('catalog-section')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleFooterSelectCategory = (category: CategoryFilter) => {
    if (category === 'accommodation') {
      handleOpenAccommodationPage();
      return;
    }
    if (category === 'transport') {
      handleOpenTransportPage();
      return;
    }
    if (category === 'tours-safaris') {
      handleOpenTopThingsToDo('Tours & Adventure');
      return;
    }
    if (category === 'restaurants') {
      handleOpenRestaurantsPage();
      return;
    }
    if (category === 'culture') {
      handleOpenTopThingsToDo('Museums & Heritage');
      return;
    }
    if (category === 'wellness') {
      handleOpenTopThingsToDo('Shopping & Markets');
      return;
    }
    setActivePage('home');
    setActiveCategory(category);
    setIsDirectoryForceOpen(true);
    window.setTimeout(() => {
      document
        .getElementById('catalog-section')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const handleOpenTopThingsToDo = (
    category: HeaderCategoryPreset = 'Attractions'
  ) => {
    setSelectedAttractionCategory(category);
    setTopThingsToDoResetKey((k) => k + 1);
    setActivePage('top-things-to-do');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAccommodationPage = () => {
    setPlacesToStayResetKey((k) => k + 1);
    setActivePage('places-to-stay');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenRestaurantsPage = () => {
    setSelectedRestaurantDestination(null);
    setSelectedRestaurantCollection(null);
    setActivePage('restaurants-destinations');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectRestaurantDestination = (
    destination: RestaurantDestinationName
  ) => {
    setSelectedRestaurantDestination(destination);
    setSelectedRestaurantCollection(null);
    setRestaurantsResetKey((k) => k + 1);
    setActivePage('restaurants');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectRestaurantCollection = (
    collectionId: RestaurantCollectionId
  ) => {
    setSelectedRestaurantDestination('Lusaka');
    setSelectedRestaurantCollection(collectionId);
    setRestaurantsResetKey((k) => k + 1);
    setActivePage('restaurants');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBrowseAllRestaurants = () => {
    setSelectedRestaurantDestination(null);
    setSelectedRestaurantCollection(null);
    setRestaurantsResetKey((k) => k + 1);
    setActivePage('restaurants');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTransportPage = () => {
    setTransportResetKey((k) => k + 1);
    setActivePage('transport');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenDestinationHub = (destinationName: string) => {
    setActiveDestinationHub(destinationName);
    setActivePage('destination-hub');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenTripPlanner = (
    tab: TripWorkspaceTab = 'itinerary',
    destinationOverride?: string
  ) => {
    if (destinationOverride) {
      setTripMeta((prev) => ({
        ...prev,
        destination: destinationOverride,
        tripName: `My Trip to ${destinationOverride}`,
      }));
    }
    setTripWorkspaceTab(tab);
    setTripWorkspaceResetKey((k) => k + 1);
    setActivePage('trip-planner');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBookingsDashboard = (
    section: BookingsDashboardSection = 'all'
  ) => {
    setBookingsSection(section);
    setBookingsResetKey((k) => k + 1);
    setActivePage('bookings-dashboard');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateTripMeta = (patch: Partial<TripPlannerMeta>) => {
    setTripMeta((prev) => {
      const next = { ...prev, ...patch };
      if (
        patch.arrivalDate ||
        patch.departureDate ||
        patch.adults !== undefined ||
        patch.children !== undefined
      ) {
        setSearch((s) => ({
          ...s,
          checkIn: next.arrivalDate,
          checkOut: next.departureDate,
          guests: Math.max(1, next.adults + next.children),
        }));
      }
      return next;
    });
  };

  const handleAddCustomExpense = (expense: Omit<CustomTripExpense, 'id'>) => {
    setCustomExpenses((prev) => [
      ...prev,
      {
        ...expense,
        id: `exp-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      },
    ]);
    setToastMessage(`Added "${expense.title}" to Additional Expenses`);
  };

  const handleRemoveCustomExpense = (id: string) => {
    setCustomExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const handleUpdateCustomExpenseQty = (id: string, nextQty: number) => {
    setCustomExpenses((prev) =>
      prev.map((e) =>
        e.id === id ? { ...e, quantity: Math.max(1, nextQty) } : e
      )
    );
  };

  const handleSaveTripPlan = (name: string) => {
    const cleanName = name.trim() || tripMeta.tripName || `Trip to ${tripMeta.destination}`;
    const newPlan: SavedTripPlan = {
      id: `plan-${Date.now()}`,
      name: cleanName,
      savedAt: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      meta: { ...tripMeta, tripName: cleanName },
      items: [...tripItems],
      customExpenses: [...customExpenses],
      promo,
      taxRatePercent,
    };
    setSavedTrips((prev) => [newPlan, ...prev]);
    setToastMessage(`Saved trip plan "${cleanName}"`);
  };

  const handleLoadSavedTrip = (planId: string) => {
    const plan = savedTrips.find((p) => p.id === planId);
    if (!plan) return;
    setTripMeta(plan.meta);
    setTripItems(plan.items);
    setCustomExpenses(plan.customExpenses);
    setPromo(plan.promo);
    setTaxRatePercent(plan.taxRatePercent);
    setSearch((s) => ({
      ...s,
      checkIn: plan.meta.arrivalDate,
      checkOut: plan.meta.departureDate,
      guests: Math.max(1, plan.meta.adults + plan.meta.children),
    }));
    setTripWorkspaceTab('itinerary');
    setTripWorkspaceResetKey((k) => k + 1);
    setToastMessage(`Loaded trip plan "${plan.name}"`);
  };

  const handleDeleteSavedTrip = (planId: string) => {
    setSavedTrips((prev) => prev.filter((p) => p.id !== planId));
    setToastMessage('Deleted saved trip plan');
  };

  const handleSubmitBookingRequest = (
    traveler: TravelerDetails
  ): CoordinatedBookingRequest => {
    const requestRef = `ZW-${new Date().getFullYear()}-${Math.floor(
      100000 + Math.random() * 899999
    )}`;
    const nowLabel = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    const supplierItems: SupplierBookingItem[] = tripItems.map((item, idx) => {
      const avail = estimateAvailabilityStatus(item.unitPrice > 0);
      return {
        id: `sup-${idx + 1}-${Date.now().toString(36)}`,
        sourceItemId: item.cartItemId,
        title: item.title,
        supplierName: item.title,
        city: item.city,
        category: item.category,
        pillarBookingGroup: mapCategoryToPillarGroup(item.category),
        date: item.selectedDate,
        quantity: item.quantity,
        unitLabel: item.unitLabel,
        configurationSummary: item.configurationSummary,
        estimatedAmount: Number((item.unitPrice * item.quantity).toFixed(2)),
        quotedAmount: null,
        confirmedAmount: null,
        amountPaid: 0,
        availabilityStatus: avail.status,
        bookingStatus: 'Request Submitted',
        supplierReference: `SUP-${requestRef.slice(-4)}-${idx + 1}`,
      };
    });

    const created: CoordinatedBookingRequest = {
      requestRef,
      submittedAt: nowLabel,
      lastUpdatedAt: nowLabel,
      tripMeta: { ...tripMeta },
      traveler,
      supplierItems,
      customExpenses: [...customExpenses],
      promoCodeApplied: promo?.code ?? null,
      discountAmount,
      taxRatePercent,
      taxAmount,
      estimatedTotal: grandTotal,
      quotedTotal: null,
      confirmedTotal: null,
      totalPaid: 0,
      outstandingBalance: grandTotal,
      overallStatus: 'Request Submitted',
    };

    setBookingRequests((prev) => [created, ...prev]);
    setToastMessage(
      `Booking request ${requestRef} submitted (awaiting supplier confirmation)`
    );
    return created;
  };

  const handleUpdateSupplierItem = (
    requestRef: string,
    itemId: string,
    patch: Partial<SupplierBookingItem>
  ) => {
    setBookingRequests((prev) =>
      prev.map((req) => {
        if (req.requestRef !== requestRef) return req;
        const nextItems = req.supplierItems.map((item) =>
          item.id === itemId ? { ...item, ...patch } : item
        );
        return recomputeBookingRequest({ ...req, supplierItems: nextItems });
      })
    );
    setToastMessage('Updated supplier booking status');
  };

  const handleSendAllToSuppliers = (requestRef: string) => {
    setBookingRequests((prev) =>
      prev.map((req) => {
        if (req.requestRef !== requestRef) return req;
        const nextItems = req.supplierItems.map((item) =>
          item.bookingStatus === 'Request Submitted'
            ? {
                ...item,
                bookingStatus:
                  'Awaiting Supplier Confirmation' as BookingWorkflowStatus,
                availabilityStatus: 'Pending Check' as const,
              }
            : item
        );
        return recomputeBookingRequest({ ...req, supplierItems: nextItems });
      })
    );
    setToastMessage(`Dispatched all pending requests in ${requestRef} to suppliers`);
  };

  const handleRecordFullPayment = (requestRef: string) => {
    setBookingRequests((prev) =>
      prev.map((req) => {
        if (req.requestRef !== requestRef) return req;
        const nextItems = req.supplierItems.map((item) => {
          if (item.bookingStatus === 'Booking Cancelled') return item;
          const settledAmt =
            item.confirmedAmount ?? item.quotedAmount ?? item.estimatedAmount;
          return {
            ...item,
            quotedAmount: item.quotedAmount ?? item.estimatedAmount,
            amountPaid: settledAmt,
            bookingStatus: (item.bookingStatus === 'Booking Confirmed'
              ? 'Booking Confirmed'
              : 'Payment Received') as BookingWorkflowStatus,
          };
        });
        return recomputeBookingRequest({ ...req, supplierItems: nextItems });
      })
    );
    setToastMessage(`Payment recorded for ${requestRef}`);
  };

  const handleNavigateHomeFromTopThings = () => {
    setActivePage('home');
    setActiveCategory('all');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeCategoryMeta =
    activeCategory === 'all'
      ? null
      : DIRECTORY_CATEGORIES.find((c) => c.id === activeCategory);

  const activeCategoryLabel =
    activeCategory === 'all'
      ? 'All Zambia Tourism Directory'
      : `${activeCategoryMeta?.number}. ${CATEGORY_LABELS[activeCategory]}`;

  const activePillar: 'discover' | 'plan' | 'book' =
    activePage === 'trip-planner'
      ? 'plan'
      : activePage === 'bookings-dashboard'
        ? 'book'
        : 'discover';

  const activeNavId: NavActionId | undefined =
    activePage === 'trip-planner'
      ? tripWorkspaceTab === 'compare'
        ? 'travel-budget'
        : tripWorkspaceTab === 'saved'
          ? 'saved-trips'
          : 'my-itinerary'
      : activePage === 'bookings-dashboard'
        ? bookingsSection === 'accommodation'
          ? 'booking-accommodation'
          : bookingsSection === 'transport'
            ? 'booking-transport'
            : bookingsSection === 'tours-safaris'
              ? 'booking-safaris'
              : bookingsSection === 'restaurants'
                ? 'booking-restaurants'
                : bookingsSection === 'assistance'
                  ? 'booking-assistance'
                  : 'my-bookings'
        : activePage === 'destination-hub'
          ? 'popular-destinations'
          : activePage === 'places-to-stay'
            ? 'accommodation'
            : activePage === 'restaurants-destinations'
              ? 'dining'
              : activePage === 'restaurants'
                ? 'restaurants'
                : activePage === 'transport'
                  ? 'transport'
                  : activePage === 'top-things-to-do'
                    ? selectedAttractionCategory === 'Tours & Adventure'
                      ? 'safaris'
                      : selectedAttractionCategory === 'Museums & Heritage'
                        ? 'cultural-heritage'
                        : 'things-to-do'
                    : showBookingDirectory
                      ? 'directory'
                      : activeCategory === 'tours-safaris'
                        ? 'safaris'
                        : activeCategory === 'wildlife'
                          ? 'wildlife'
                          : activeCategory === 'culture'
                            ? 'cultural-heritage'
                            : undefined;

  return (
    <div id="top" className="min-h-screen flex flex-col bg-white text-[#002B11]">
      <TopBar
        activeNavId={activeNavId}
        activePillar={activePillar}
        itemCount={tripItems.length}
        favouritesCount={favouriteIds.size}
        bookingsCount={bookingRequests.length}
        savedTripsCount={savedTrips.length}
        signedInUser={signedInUser}
        onOpenSignIn={() => setIsSignInModalOpen(true)}
        onSignOut={() => {
          setSignedInUser(null);
          setToastMessage('Signed out of ZambiaWay');
        }}
        onOpenDownload={() => setIsDownloadModalOpen(true)}
        onOpenFavourites={() => setIsFavouritesModalOpen(true)}
        onOpenAiChat={() => setIsAiChatModalOpen(true)}
        onToggleTripBill={handleToggleTopBarBill}
        onNavigate={handleTopBarNavigate}
      />

      {activePage === 'destination-hub' ? (
        <>
          <main className="flex-1">
            <DestinationHubPage
              destinationName={activeDestinationHub}
              search={search}
              nightsCount={nightsCount}
              favouriteIds={favouriteIds}
              inTripListingIds={inTripListingIds}
              onSelectDestination={handleOpenDestinationHub}
              onToggleFavourite={handleToggleFavourite}
              onSelectListing={setSelectedListing}
              onSelectRestaurant={setSelectedRestaurant}
              onSelectDiscoveryItem={setSelectedDiscoveryItem}
              onQuickAddToTrip={handleAddToTrip}
              onPlanTripHere={(destName) =>
                handleOpenTripPlanner('itinerary', destName)
              }
              onOpenCategoryPage={(page) => {
                if (page === 'places-to-stay') handleOpenAccommodationPage();
                else if (page === 'restaurants') handleBrowseAllRestaurants();
                else if (page === 'top-things-to-do')
                  handleOpenTopThingsToDo('Attractions');
                else if (page === 'transport') handleOpenTransportPage();
              }}
              onNavigateHome={handleNavigateHomeFromTopThings}
            />
          </main>

          <TripBillSidebar
            drawerOnly
            items={tripItems}
            subtotal={subtotal}
            promo={promo}
            discountAmount={discountAmount}
            taxRatePercent={taxRatePercent}
            taxAmount={taxAmount}
            grandTotal={grandTotal}
            isCollapsed={false}
            isMobileOpen={isMobileBillOpen}
            onToggleCollapse={() => {}}
            onCloseMobile={() => setIsMobileBillOpen(false)}
            onOpenMobile={() => setIsMobileBillOpen(true)}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onApplyPromo={handleApplyPromo}
            onRemovePromo={() => setPromo(null)}
            onChangeTaxRate={setTaxRatePercent}
            onClearTrip={() => {
              setTripItems([]);
              setPromo(null);
            }}
            onLoadSampleTrip={handleLoadSampleTrip}
            onOpenFullPlanner={() => {
              setIsMobileBillOpen(false);
              handleOpenTripPlanner('itinerary');
            }}
            onProceedToCheckout={() => {
              setIsMobileBillOpen(false);
              setIsCheckoutOpen(true);
            }}
          />
        </>
      ) : activePage === 'trip-planner' ? (
        <main className="flex-1">
          <TripPlanWorkspacePage
            key={`${tripWorkspaceResetKey}-${tripWorkspaceTab}`}
            initialTab={tripWorkspaceTab}
            tripMeta={tripMeta}
            onUpdateTripMeta={handleUpdateTripMeta}
            nightsCount={nightsCount}
            items={tripItems}
            customExpenses={customExpenses}
            savedTrips={savedTrips}
            latestBookingRequest={bookingRequests[0] ?? null}
            subtotal={subtotal}
            customExpensesTotal={customExpensesTotal}
            promo={promo}
            discountAmount={discountAmount}
            taxRatePercent={taxRatePercent}
            taxAmount={taxAmount}
            grandTotal={grandTotal}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onQuickAddToTrip={handleAddToTrip}
            onAddCustomExpense={handleAddCustomExpense}
            onRemoveCustomExpense={handleRemoveCustomExpense}
            onUpdateCustomExpenseQty={handleUpdateCustomExpenseQty}
            onApplyPromo={handleApplyPromo}
            onRemovePromo={() => setPromo(null)}
            onChangeTaxRate={setTaxRatePercent}
            onSaveTripPlan={handleSaveTripPlan}
            onLoadSavedTrip={handleLoadSavedTrip}
            onDeleteSavedTrip={handleDeleteSavedTrip}
            onLoadSampleTrip={handleLoadSampleTrip}
            onProceedToBooking={() => setIsCheckoutOpen(true)}
            onNavigateDirectoryPage={(page) => {
              if (page === 'places-to-stay') handleOpenAccommodationPage();
              else if (page === 'restaurants') handleBrowseAllRestaurants();
              else if (page === 'top-things-to-do')
                handleOpenTopThingsToDo('Attractions');
              else if (page === 'transport') handleOpenTransportPage();
            }}
            onOpenDestinationHub={handleOpenDestinationHub}
            onSelectListing={setSelectedListing}
            onNotify={setToastMessage}
            onNavigateHome={handleNavigateHomeFromTopThings}
          />
        </main>
      ) : activePage === 'bookings-dashboard' ? (
        <main className="flex-1">
          <BookingsDashboardPage
            key={`${bookingsResetKey}-${bookingsSection}`}
            initialSection={bookingsSection}
            bookingRequests={bookingRequests}
            onUpdateSupplierItem={handleUpdateSupplierItem}
            onSendAllToSuppliers={handleSendAllToSuppliers}
            onRecordFullPayment={handleRecordFullPayment}
            onOpenTripPlanner={() => handleOpenTripPlanner('itinerary')}
            onLoadSampleTripAndOpenCheckout={() => {
              if (tripItems.length === 0) handleLoadSampleTrip();
              setIsCheckoutOpen(true);
            }}
            onNotify={setToastMessage}
            onNavigateHome={handleNavigateHomeFromTopThings}
          />
        </main>
      ) : activePage === 'top-things-to-do' ? (
        <>
          <main className="flex-1">
            <TopThingsToDoPage
              key={`${topThingsToDoResetKey}-${selectedAttractionCategory}`}
              initialCategory={selectedAttractionCategory}
              search={search}
              onUpdateSearch={handleUpdateSearch}
              favouriteIds={favouriteIds}
              onToggleFavourite={handleToggleFavourite}
              onNavigateHome={handleNavigateHomeFromTopThings}
              onAddExperienceToTrip={handleAddTopAttractionExperience}
            />
          </main>

          <TripBillSidebar
            drawerOnly
            items={tripItems}
            subtotal={subtotal}
            promo={promo}
            discountAmount={discountAmount}
            taxRatePercent={taxRatePercent}
            taxAmount={taxAmount}
            grandTotal={grandTotal}
            isCollapsed={false}
            isMobileOpen={isMobileBillOpen}
            onToggleCollapse={() => {}}
            onCloseMobile={() => setIsMobileBillOpen(false)}
            onOpenMobile={() => setIsMobileBillOpen(true)}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onApplyPromo={handleApplyPromo}
            onRemovePromo={() => setPromo(null)}
            onChangeTaxRate={setTaxRatePercent}
            onClearTrip={() => {
              setTripItems([]);
              setPromo(null);
            }}
            onLoadSampleTrip={handleLoadSampleTrip}
            onOpenFullPlanner={() => {
              setIsMobileBillOpen(false);
              handleOpenTripPlanner('itinerary');
            }}
            onProceedToCheckout={() => {
              setIsMobileBillOpen(false);
              setIsCheckoutOpen(true);
            }}
          />
        </>
      ) : activePage === 'places-to-stay' ? (
        <>
          <main className="flex-1">
            <PlacesToStayPage
              key={placesToStayResetKey}
              search={search}
              onUpdateSearch={handleUpdateSearch}
              favouriteIds={favouriteIds}
              onToggleFavourite={handleToggleFavourite}
              onNavigateHome={handleNavigateHomeFromTopThings}
              onSelectAccommodationListing={setSelectedListing}
            />
          </main>

          <TripBillSidebar
            drawerOnly
            items={tripItems}
            subtotal={subtotal}
            promo={promo}
            discountAmount={discountAmount}
            taxRatePercent={taxRatePercent}
            taxAmount={taxAmount}
            grandTotal={grandTotal}
            isCollapsed={false}
            isMobileOpen={isMobileBillOpen}
            onToggleCollapse={() => {}}
            onCloseMobile={() => setIsMobileBillOpen(false)}
            onOpenMobile={() => setIsMobileBillOpen(true)}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onApplyPromo={handleApplyPromo}
            onRemovePromo={() => setPromo(null)}
            onChangeTaxRate={setTaxRatePercent}
            onClearTrip={() => {
              setTripItems([]);
              setPromo(null);
            }}
            onLoadSampleTrip={handleLoadSampleTrip}
            onOpenFullPlanner={() => {
              setIsMobileBillOpen(false);
              handleOpenTripPlanner('itinerary');
            }}
            onProceedToCheckout={() => {
              setIsMobileBillOpen(false);
              setIsCheckoutOpen(true);
            }}
          />
        </>
      ) : activePage === 'restaurants-destinations' ? (
        <>
          <main className="flex-1">
            <BestZambiaRestaurantsPage
              onSelectDestination={handleSelectRestaurantDestination}
              onBrowseAllRestaurants={handleBrowseAllRestaurants}
              onNavigateHome={handleNavigateHomeFromTopThings}
              favouriteIds={favouriteIds}
              onToggleFavourite={handleToggleFavourite}
              onSelectRestaurant={setSelectedRestaurant}
              onSelectCollection={handleSelectRestaurantCollection}
            />
          </main>

          <TripBillSidebar
            drawerOnly
            items={tripItems}
            subtotal={subtotal}
            promo={promo}
            discountAmount={discountAmount}
            taxRatePercent={taxRatePercent}
            taxAmount={taxAmount}
            grandTotal={grandTotal}
            isCollapsed={false}
            isMobileOpen={isMobileBillOpen}
            onToggleCollapse={() => {}}
            onCloseMobile={() => setIsMobileBillOpen(false)}
            onOpenMobile={() => setIsMobileBillOpen(true)}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onApplyPromo={handleApplyPromo}
            onRemovePromo={() => setPromo(null)}
            onChangeTaxRate={setTaxRatePercent}
            onClearTrip={() => {
              setTripItems([]);
              setPromo(null);
            }}
            onLoadSampleTrip={handleLoadSampleTrip}
            onOpenFullPlanner={() => {
              setIsMobileBillOpen(false);
              handleOpenTripPlanner('itinerary');
            }}
            onProceedToCheckout={() => {
              setIsMobileBillOpen(false);
              setIsCheckoutOpen(true);
            }}
          />
        </>
      ) : activePage === 'restaurants' ? (
        <>
          <main className="flex-1">
            <RestaurantsPage
              key={`${restaurantsResetKey}-${selectedRestaurantDestination ?? 'all'}-${selectedRestaurantCollection ?? 'none'}`}
              search={search}
              onUpdateSearch={handleUpdateSearch}
              favouriteIds={favouriteIds}
              onToggleFavourite={handleToggleFavourite}
              onNavigateHome={handleNavigateHomeFromTopThings}
              onBackToDestinations={handleOpenRestaurantsPage}
              initialDestination={selectedRestaurantDestination}
              initialCollection={selectedRestaurantCollection}
              onSelectRestaurant={setSelectedRestaurant}
            />
          </main>

          <TripBillSidebar
            drawerOnly
            items={tripItems}
            subtotal={subtotal}
            promo={promo}
            discountAmount={discountAmount}
            taxRatePercent={taxRatePercent}
            taxAmount={taxAmount}
            grandTotal={grandTotal}
            isCollapsed={false}
            isMobileOpen={isMobileBillOpen}
            onToggleCollapse={() => {}}
            onCloseMobile={() => setIsMobileBillOpen(false)}
            onOpenMobile={() => setIsMobileBillOpen(true)}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onApplyPromo={handleApplyPromo}
            onRemovePromo={() => setPromo(null)}
            onChangeTaxRate={setTaxRatePercent}
            onClearTrip={() => {
              setTripItems([]);
              setPromo(null);
            }}
            onLoadSampleTrip={handleLoadSampleTrip}
            onOpenFullPlanner={() => {
              setIsMobileBillOpen(false);
              handleOpenTripPlanner('itinerary');
            }}
            onProceedToCheckout={() => {
              setIsMobileBillOpen(false);
              setIsCheckoutOpen(true);
            }}
          />
        </>
      ) : activePage === 'transport' ? (
        <>
          <main className="flex-1">
            <TransportServicesPage
              key={transportResetKey}
              search={search}
              favouriteIds={favouriteIds}
              onToggleFavourite={handleToggleFavourite}
              onNavigateHome={handleNavigateHomeFromTopThings}
              onAddToTrip={handleAddToTrip}
            />
          </main>

          <TripBillSidebar
            drawerOnly
            items={tripItems}
            subtotal={subtotal}
            promo={promo}
            discountAmount={discountAmount}
            taxRatePercent={taxRatePercent}
            taxAmount={taxAmount}
            grandTotal={grandTotal}
            isCollapsed={false}
            isMobileOpen={isMobileBillOpen}
            onToggleCollapse={() => {}}
            onCloseMobile={() => setIsMobileBillOpen(false)}
            onOpenMobile={() => setIsMobileBillOpen(true)}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onApplyPromo={handleApplyPromo}
            onRemovePromo={() => setPromo(null)}
            onChangeTaxRate={setTaxRatePercent}
            onClearTrip={() => {
              setTripItems([]);
              setPromo(null);
            }}
            onLoadSampleTrip={handleLoadSampleTrip}
            onOpenFullPlanner={() => {
              setIsMobileBillOpen(false);
              handleOpenTripPlanner('itinerary');
            }}
            onProceedToCheckout={() => {
              setIsMobileBillOpen(false);
              setIsCheckoutOpen(true);
            }}
          />
        </>
      ) : (
        <>
          <HeroSearchSection
            activeCategory={activeCategory}
            onSelectCategory={handleSelectCategory}
            search={search}
            onUpdateSearch={handleUpdateSearch}
            activeQuickFilters={activeQuickFilters}
            onToggleQuickFilter={handleToggleQuickFilter}
            onClearFilters={handleClearFilters}
            categoryCounts={categoryCounts}
            nightsCount={nightsCount}
            onOpenTripPlanner={() => handleOpenTripPlanner('itinerary')}
            onOpenBookingsDashboard={() => handleOpenBookingsDashboard('all')}
          />

          {/* Main Workspace: Discovery Homepage OR Filtered Bookable Directory + Persistent Trip Bill */}
          <div id="catalog-section" className="flex-1">
            {!showBookingDirectory ? (
              <>
                <DiscoverySections
                  activeEssential={activeEssential}
                  onSelectEssential={setActiveEssential}
                  favouriteIds={favouriteIds}
                  onToggleFavourite={handleToggleFavourite}
                  onSelectDiscoveryItem={setSelectedDiscoveryItem}
                  onOpenSeeAll={setSeeAllSection}
                  onSelectForum={setSelectedForumThread}
                  onSelectDestination={setSelectedDestination}
                  onExploreSponsored={handleExploreSponsored}
                  onBrowseAllDirectory={handleBrowseAllDirectory}
                  onOpenTopThingsToDo={() => handleOpenTopThingsToDo('Attractions')}
                  onOpenAccommodationPage={handleOpenAccommodationPage}
                  onSelectAccommodationListing={setSelectedListing}
                  onOpenRestaurantsPage={handleOpenRestaurantsPage}
                  onSelectRestaurant={setSelectedRestaurant}
                  onOpenTransportPage={handleOpenTransportPage}
                  onOpenTripPlanner={() => handleOpenTripPlanner('itinerary')}
                  onOpenBookingsDashboard={() =>
                    handleOpenBookingsDashboard('all')
                  }
                  activeCategory={activeCategory}
                  onSelectCategory={handleSelectCategory}
                />

                {/* Slide-Over Trip Bill Drawer + Mobile Bar on Discovery Mode */}
                <TripBillSidebar
                  drawerOnly
                  items={tripItems}
                  subtotal={subtotal}
                  promo={promo}
                  discountAmount={discountAmount}
                  taxRatePercent={taxRatePercent}
                  taxAmount={taxAmount}
                  grandTotal={grandTotal}
                  isCollapsed={false}
                  isMobileOpen={isMobileBillOpen}
                  onToggleCollapse={() => {}}
                  onCloseMobile={() => setIsMobileBillOpen(false)}
                  onOpenMobile={() => setIsMobileBillOpen(true)}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemoveItem={handleRemoveItem}
                  onApplyPromo={handleApplyPromo}
                  onRemovePromo={() => setPromo(null)}
                  onChangeTaxRate={setTaxRatePercent}
                  onClearTrip={() => {
                    setTripItems([]);
                    setPromo(null);
                  }}
                  onLoadSampleTrip={handleLoadSampleTrip}
                  onOpenFullPlanner={() => {
                    setIsMobileBillOpen(false);
                    handleOpenTripPlanner('itinerary');
                  }}
                  onProceedToCheckout={() => {
                    setIsMobileBillOpen(false);
                    setIsCheckoutOpen(true);
                  }}
                />
              </>
            ) : (
          <main className="no-print max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-24 lg:pb-12">
            <div className="mb-5">
              <button
                type="button"
                onClick={handleClearFilters}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#F2F2F2] hover:bg-[#E5ECE7] text-xs font-bold text-[#002B11] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#00AA6C]" />
                Back to Zambia Discovery
              </button>
            </div>

            <div className="flex items-start gap-8">
              {/* Left: Curated Listings Grid */}
              <div className="flex-1 min-w-0">
                {/* Results Header & Sort */}
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-black/[0.08] mb-6">
                  <div>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#00AA6C] mb-1">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{search.city}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">
                        {nightsCount} {nightsCount === 1 ? 'night' : 'nights'} ·{' '}
                        {search.guests} {search.guests === 1 ? 'guest' : 'guests'}
                      </span>
                    </div>
                    <h2 className="text-2xl font-display font-extrabold text-[#002B11] tracking-tight">
                      {activeCategoryLabel}
                    </h2>
                    <p className="text-xs sm:text-sm text-[#002B11]/65 mt-0.5 tabular-nums">
                      {activeCategoryMeta
                        ? `${activeCategoryMeta.scopeDescription} · `
                        : 'All 10 tourism directory categories · '}
                      Showing {displayedListings.length}{' '}
                      {displayedListings.length === 1
                        ? 'curated listing'
                        : 'curated listings'}
                    </p>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <ArrowUpDown className="w-4 h-4 text-[#00AA6C]" />
                    <label
                      htmlFor="sort-select"
                      className="text-xs font-semibold text-[#002B11]/65"
                    >
                      Sort:
                    </label>
                    <select
                      id="sort-select"
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      className="px-3 py-2 rounded-full bg-[#F2F2F2] border border-black/10 text-xs font-semibold text-[#002B11] focus:outline-none focus:ring-2 focus:ring-[#00AA6C] cursor-pointer"
                    >
                      <option value="price-available-most-reviewed">
                        Price Available + Most Reviewed
                      </option>
                      <option value="most-reviewed">Most Reviewed</option>
                      <option value="rating">Highest Rated</option>
                      <option value="recommended">Recommended</option>
                      <option value="az">A–Z</option>
                      <option value="za">Z–A</option>
                      <option value="price-asc">Price: Low to High</option>
                      <option value="price-desc">Price: High to Low</option>
                    </select>
                  </div>
                </div>

                {/* Catalog Cards */}
                {displayedListings.length === 0 ? (
                  <div className="py-16 px-6 text-center rounded-2xl bg-[#F2F2F2]/70 border border-black/[0.06]">
                    <h3 className="text-lg font-display font-bold text-[#002B11]">
                      No listings match your current filters
                    </h3>
                    <p className="mt-1.5 text-sm text-[#002B11]/65 max-w-md mx-auto">
                      Try selecting “All Zambia” or clearing one of your quick filters to explore all 10 tourism categories or browse the full discovery guide.
                    </p>
                    <button
                      type="button"
                      onClick={handleClearFilters}
                      className="mt-5 px-5 py-2.5 rounded-full bg-[#002B11] text-white text-xs font-bold hover:bg-[#003D18] transition-colors cursor-pointer"
                    >
                      Reset All Filters
                    </button>
                  </div>
                ) : (
                  <div
                    className={`grid grid-cols-1 md:grid-cols-2 ${
                      isSidebarCollapsed ? 'xl:grid-cols-3' : '2xl:grid-cols-3'
                    } gap-6`}
                  >
                    {displayedListings.map((listing) => (
                      <ListingCard
                        key={listing.id}
                        listing={listing}
                        isInTrip={inTripListingIds.has(listing.id)}
                        onOpenDetail={setSelectedListing}
                        onQuickAdd={handleQuickAddListing}
                      />
                    ))}
                  </div>
                )}
              </div>

              {/* Right: Sticky Collapsible Trip Bill Sidebar */}
              <TripBillSidebar
                items={tripItems}
                subtotal={subtotal}
                promo={promo}
                discountAmount={discountAmount}
                taxRatePercent={taxRatePercent}
                taxAmount={taxAmount}
                grandTotal={grandTotal}
                isCollapsed={isSidebarCollapsed}
                isMobileOpen={isMobileBillOpen}
                onToggleCollapse={() => setIsSidebarCollapsed((v) => !v)}
                onCloseMobile={() => setIsMobileBillOpen(false)}
                onOpenMobile={() => setIsMobileBillOpen(true)}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem}
                onApplyPromo={handleApplyPromo}
                onRemovePromo={() => setPromo(null)}
                onChangeTaxRate={setTaxRatePercent}
                onClearTrip={() => {
                  setTripItems([]);
                  setPromo(null);
                }}
                onLoadSampleTrip={handleLoadSampleTrip}
                onOpenFullPlanner={() => {
                  setIsMobileBillOpen(false);
                  handleOpenTripPlanner('itinerary');
                }}
                onProceedToCheckout={() => {
                  setIsMobileBillOpen(false);
                  setIsCheckoutOpen(true);
                }}
              />
            </div>
          </main>
        )}
      </div>
        </>
      )}

      {/* Dark-Green ZambiaWay Footer */}
      <SiteFooter
        currency={currency}
        country={country}
        onChangeCurrency={(nextCurrency) => {
          setCurrency(nextCurrency);
          setToastMessage(`Region currency preference set to ${nextCurrency}`);
        }}
        onChangeCountry={(nextCountry) => {
          setCountry(nextCountry);
          setToastMessage(`Region updated to ${nextCountry}`);
        }}
        onSelectDirectoryCategory={handleFooterSelectCategory}
        onScrollToThingsToDo={() => handleOpenTopThingsToDo('Attractions')}
        onOpenTripPlanner={() => handleOpenTripPlanner('itinerary')}
        onOpenBookingsDashboard={() => handleOpenBookingsDashboard('all')}
        onOpenInfoModal={setFooterInfoTopic}
      />

      {/* Toast Notification on Add / Favourite / Region Update */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed bottom-20 lg:bottom-6 left-4 sm:left-6 z-40 bg-[#002B11] text-white px-4 py-3 rounded-xl shadow-lg border border-white/10 flex items-center gap-2.5 text-xs font-semibold max-w-sm"
        >
          <CheckCircle2 className="w-4 h-4 text-[#34E0A1] shrink-0" />
          <span className="truncate">{toastMessage}</span>
        </div>
      )}

      {/* Bookable Listing Detail Modal */}
      <ListingDetailModal
        listing={selectedListing}
        search={search}
        defaultNights={nightsCount}
        onClose={() => setSelectedListing(null)}
        onAddToTrip={handleAddToTrip}
      />

      {/* Dedicated Restaurant Detail & Trip Bill Reservation Modal */}
      <RestaurantDetailModal
        restaurant={selectedRestaurant}
        search={search}
        isFavourite={
          selectedRestaurant ? favouriteIds.has(selectedRestaurant.id) : false
        }
        onToggleFavourite={handleToggleFavourite}
        onClose={() => setSelectedRestaurant(null)}
        onAddToTrip={handleAddToTrip}
      />

      {/* Discovery Item Detail Modal */}
      <DiscoveryDetailModal
        item={selectedDiscoveryItem}
        defaultDate={search.checkIn}
        defaultGuests={search.guests}
        defaultNights={nightsCount}
        isFavourite={
          selectedDiscoveryItem ? favouriteIds.has(selectedDiscoveryItem.id) : false
        }
        onToggleFavourite={handleToggleFavourite}
        onClose={() => setSelectedDiscoveryItem(null)}
        onAddToTrip={handleAddDiscoveryItemToTrip}
      />

      {/* See All Modal */}
      <SeeAllModal
        section={seeAllSection}
        favouriteIds={favouriteIds}
        onToggleFavourite={handleToggleFavourite}
        onSelectItem={setSelectedDiscoveryItem}
        onSelectForum={setSelectedForumThread}
        onClose={() => setSeeAllSection(null)}
      />

      {/* Forum Discussion Modal */}
      <ForumThreadModal
        thread={selectedForumThread}
        onClose={() => setSelectedForumThread(null)}
      />

      {/* Best Cities Destination Modal */}
      <DestinationModal
        destination={selectedDestination}
        onClose={() => setSelectedDestination(null)}
        onOpenDestinationHub={handleOpenDestinationHub}
        onPlanTripToDestination={(destName) =>
          handleOpenTripPlanner('itinerary', destName)
        }
        onExploreCityListings={handleExploreCityListings}
      />

      {/* Footer Info / Legal Modal */}
      <FooterInfoModal
        topic={footerInfoTopic}
        onClose={() => setFooterInfoTopic(null)}
      />

      {/* Saved Favourites Modal */}
      <SavedFavouritesModal
        isOpen={isFavouritesModalOpen}
        favouriteIds={favouriteIds}
        onToggleFavourite={handleToggleFavourite}
        onClose={() => setIsFavouritesModalOpen(false)}
        onOpenAccommodationListing={setSelectedListing}
        onOpenRestaurant={setSelectedRestaurant}
        onOpenDiscoveryItem={setSelectedDiscoveryItem}
        onOpenTopThingsToDo={() => handleOpenTopThingsToDo('Attractions')}
        onOpenAccommodationPage={handleOpenAccommodationPage}
        onOpenRestaurantsPage={handleOpenRestaurantsPage}
        onOpenTransportPage={handleOpenTransportPage}
      />

      {/* Download & Export Modal */}
      <DownloadModal
        isOpen={isDownloadModalOpen}
        items={tripItems}
        subtotal={subtotal}
        promo={promo}
        discountAmount={discountAmount}
        taxRatePercent={taxRatePercent}
        taxAmount={taxAmount}
        grandTotal={grandTotal}
        travelerName={signedInUser?.fullName}
        onClose={() => setIsDownloadModalOpen(false)}
        onLoadSampleTrip={handleLoadSampleTrip}
        onOpenCheckout={() => setIsCheckoutOpen(true)}
        onNotify={setToastMessage}
      />

      {/* AI Travel Assistant Chat Modal */}
      <AiTravelChatModal
        isOpen={isAiChatModalOpen}
        tripItems={tripItems}
        grandTotal={grandTotal}
        onClose={() => setIsAiChatModalOpen(false)}
      />

      {/* Sign In Modal */}
      <SignInModal
        isOpen={isSignInModalOpen}
        onClose={() => setIsSignInModalOpen(false)}
        onSignIn={(profile) => {
          setSignedInUser(profile);
          setToastMessage(`Signed in as ${profile.fullName}`);
        }}
      />

      {/* Checkout & Coordinated Booking Request Modal */}
      <CheckoutInvoiceModal
        isOpen={isCheckoutOpen}
        items={tripItems}
        customExpenses={customExpenses}
        subtotal={subtotal}
        promo={promo}
        discountAmount={discountAmount}
        taxRatePercent={taxRatePercent}
        taxAmount={taxAmount}
        grandTotal={grandTotal}
        defaultTraveler={signedInUser}
        onClose={() => setIsCheckoutOpen(false)}
        onSubmitBookingRequest={handleSubmitBookingRequest}
        onOpenBookingsDashboard={() => handleOpenBookingsDashboard('all')}
        onCompleteNewTrip={() => {
          setTripItems([]);
          setCustomExpenses([]);
          setPromo(null);
          setIsCheckoutOpen(false);
        }}
      />
    </div>
  );
}
