import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  BedDouble,
  BookmarkCheck,
  Calendar,
  Car,
  Check,
  Compass,
  FolderOpen,
  Home,
  Minus,
  Plus,
  Printer,
  ReceiptText,
  Scale,
  Share2,
  Sparkles,
  Tag,
  Trash2,
  Users,
  Utensils,
  Wallet,
} from 'lucide-react';
import { accommodationToListing } from '../data/accommodationData';
import { BEST_CITIES_ZAMBIA } from '../data/discoveryData';
import { restaurantToListing } from '../data/restaurantsData';
import { transportProviderToListing } from '../data/transportData';
import {
  CoordinatedBookingRequest,
  CustomTripExpense,
  Listing,
  ListingCity,
  POPULAR_DESTINATIONS,
  PromoCodeState,
  SavedTripPlan,
  TripItem,
  TripPlannerMeta,
} from '../types/booking';
import {
  getDestinationHubBundle,
  mapCategoryToTripSection,
  topAttractionToDiscoveryItem,
} from '../utils/destinationMatcher';

export type TripWorkspaceTab = 'itinerary' | 'compare' | 'saved';

interface TripPlanWorkspacePageProps {
  initialTab?: TripWorkspaceTab;
  tripMeta: TripPlannerMeta;
  onUpdateTripMeta: (patch: Partial<TripPlannerMeta>) => void;
  nightsCount: number;
  items: TripItem[];
  customExpenses: CustomTripExpense[];
  savedTrips: SavedTripPlan[];
  latestBookingRequest: CoordinatedBookingRequest | null;
  subtotal: number;
  customExpensesTotal: number;
  promo: PromoCodeState | null;
  discountAmount: number;
  taxRatePercent: number;
  taxAmount: number;
  grandTotal: number;
  onUpdateQuantity: (cartItemId: string, nextQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onQuickAddToTrip: (item: Omit<TripItem, 'cartItemId'>) => void;
  onAddCustomExpense: (expense: Omit<CustomTripExpense, 'id'>) => void;
  onRemoveCustomExpense: (id: string) => void;
  onUpdateCustomExpenseQty: (id: string, nextQty: number) => void;
  onApplyPromo: (code: string) => { ok: boolean; message: string };
  onRemovePromo: () => void;
  onChangeTaxRate: (rate: number) => void;
  onSaveTripPlan: (name: string) => void;
  onLoadSavedTrip: (planId: string) => void;
  onDeleteSavedTrip: (planId: string) => void;
  onLoadSampleTrip: () => void;
  onProceedToBooking: () => void;
  onNavigateDirectoryPage: (
    page: 'places-to-stay' | 'restaurants' | 'top-things-to-do' | 'transport'
  ) => void;
  onOpenDestinationHub: (destinationName: string) => void;
  onSelectListing: (listing: Listing) => void;
  onNotify: (message: string) => void;
  onNavigateHome: () => void;
}

const STARTING_LOCATIONS = [
  'Lusaka',
  'Livingstone',
  'Ndola',
  'Kitwe',
  'South Luangwa',
  'Solwezi',
  'International Arrival (LUN)',
  'International Arrival (LVI)',
];

const DEST_OPTIONS = Array.from(
  new Set([
    ...POPULAR_DESTINATIONS,
    ...BEST_CITIES_ZAMBIA.map((c) => c.name),
  ])
);

const QUICK_EXPENSE_PRESETS = [
  {
    title: 'Mosi-oa-Tunya / Victoria Falls Park Entry',
    categoryLabel: 'Park Entry Fees',
    unitPrice: 20,
  },
  {
    title: 'South Luangwa Conservation & Park Levy',
    categoryLabel: 'Park Entry Fees',
    unitPrice: 25,
  },
  {
    title: 'Estimated 4x4 Fuel & Toll Allowance',
    categoryLabel: 'Fuel & Tolls',
    unitPrice: 85,
  },
  {
    title: 'KAZA Univisa / Border Stamp Provision',
    categoryLabel: 'Travel Documentation',
    unitPrice: 50,
  },
];

export const TripPlanWorkspacePage: React.FC<TripPlanWorkspacePageProps> = ({
  initialTab = 'itinerary',
  tripMeta,
  onUpdateTripMeta,
  nightsCount,
  items,
  customExpenses,
  savedTrips,
  latestBookingRequest,
  subtotal,
  customExpensesTotal,
  promo,
  discountAmount,
  taxRatePercent,
  taxAmount,
  grandTotal,
  onUpdateQuantity,
  onRemoveItem,
  onQuickAddToTrip,
  onAddCustomExpense,
  onRemoveCustomExpense,
  onUpdateCustomExpenseQty,
  onApplyPromo,
  onRemovePromo,
  onChangeTaxRate,
  onSaveTripPlan,
  onLoadSavedTrip,
  onDeleteSavedTrip,
  onLoadSampleTrip,
  onProceedToBooking,
  onNavigateDirectoryPage,
  onOpenDestinationHub,
  onSelectListing,
  onNotify,
  onNavigateHome,
}) => {
  const [activeTab, setActiveTab] = useState<TripWorkspaceTab>(initialTab);
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);
  const [saveName, setSaveName] = useState('');

  // Custom Expense Form
  const [expTitle, setExpTitle] = useState('');
  const [expCategory, setExpCategory] = useState('Park Entry Fees');
  const [expPrice, setExpPrice] = useState('25');
  const [expQty, setExpQty] = useState('1');

  const groupedItems = useMemo(() => {
    const accommodation = items.filter(
      (i) => mapCategoryToTripSection(i.category) === 'accommodation'
    );
    const transport = items.filter(
      (i) => mapCategoryToTripSection(i.category) === 'transport'
    );
    const activities = items.filter(
      (i) => mapCategoryToTripSection(i.category) === 'activities'
    );
    const restaurants = items.filter(
      (i) => mapCategoryToTripSection(i.category) === 'restaurants'
    );
    return { accommodation, transport, activities, restaurants };
  }, [items]);

  const categoryTotals = useMemo(() => {
    const sum = (list: TripItem[]) =>
      list.reduce((acc, i) => acc + i.unitPrice * i.quantity, 0);
    return {
      accommodation: sum(groupedItems.accommodation),
      transport: sum(groupedItems.transport),
      activities: sum(groupedItems.activities),
      restaurants: sum(groupedItems.restaurants),
      additional: customExpensesTotal,
    };
  }, [groupedItems, customExpensesTotal]);

  const compareBundle = useMemo(
    () => getDestinationHubBundle(tripMeta.destination || 'Livingstone'),
    [tripMeta.destination]
  );

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = onApplyPromo(promoInput.trim());
    setPromoFeedback(res);
    if (res.ok) setPromoInput('');
  };

  const handleExpenseSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = expTitle.trim();
    const numericPrice = Number(expPrice);
    const numericQty = Math.max(1, Math.round(Number(expQty) || 1));
    if (!trimmed || Number.isNaN(numericPrice) || numericPrice <= 0) {
      onNotify('Enter an expense name and a positive USD amount.');
      return;
    }
    onAddCustomExpense({
      title: trimmed,
      categoryLabel: expCategory,
      unitPrice: Number(numericPrice.toFixed(2)),
      quantity: numericQty,
    });
    setExpTitle('');
    setExpPrice('25');
    setExpQty('1');
  };

  const handleShareItinerary = async () => {
    const lines = [
      `ZambiaWay Trip Plan: ${tripMeta.startingLocation} to ${tripMeta.destination}`,
      `Dates: ${tripMeta.arrivalDate} to ${tripMeta.departureDate} (${nightsCount} nights)`,
      `Travellers: ${tripMeta.adults} adults${tripMeta.children > 0 ? `, ${tripMeta.children} children` : ''}`,
      '',
      ...items.map(
        (i) =>
          `- [${i.category}] ${i.title} (${i.quantity} ${i.unitLabel}): $${(i.unitPrice * i.quantity).toLocaleString()}`
      ),
      ...customExpenses.map(
        (c) =>
          `- [${c.categoryLabel}] ${c.title} (${c.quantity}x): $${(c.unitPrice * c.quantity).toLocaleString()}`
      ),
      '',
      `Estimated Trip Total: $${grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`,
    ];
    try {
      await navigator.clipboard.writeText(lines.join('\n'));
      onNotify('Trip itinerary and budget copied to clipboard');
    } catch {
      onNotify('Summary ready — use Print Budget to save or share a PDF.');
    }
  };

  const handleSaveSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const label =
      saveName.trim() ||
      `${tripMeta.destination} Trip (${tripMeta.arrivalDate})`;
    onSaveTripPlan(label);
    setSaveName('');
  };

  const renderSectionItems = (
    title: string,
    description: string,
    icon: React.ReactNode,
    sectionItems: TripItem[],
    emptyActionLabel: string,
    onActionClick: () => void,
    sectionSubtotal: number
  ) => (
    <section className="rounded-2xl border border-black/[0.08] bg-white overflow-hidden">
      <div className="px-5 py-4 border-b border-black/[0.06] bg-[#FAFAFA] flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-full bg-[#EDF8F3] border border-[#00AA6C]/25 flex items-center justify-center text-[#00AA6C] shrink-0">
            {icon}
          </div>
          <div>
            <h3 className="text-base font-display font-bold text-[#002B11]">
              {title}
            </h3>
            <p className="text-xs text-[#002B11]/60">{description}</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-mono text-sm font-extrabold text-[#002B11] tabular-nums">
            ${sectionSubtotal.toLocaleString()}
          </span>
          <button
            type="button"
            onClick={onActionClick}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-white border border-black/15 hover:border-[#00AA6C] text-xs font-bold text-[#002B11] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#00AA6C]" />
            <span>{emptyActionLabel}</span>
          </button>
        </div>
      </div>

      <div className="p-4 sm:p-5">
        {sectionItems.length === 0 ? (
          <div className="py-5 px-4 rounded-xl border border-dashed border-black/15 bg-[#F9FBF9] flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-[#002B11]/65">
              No items selected under {title.toLowerCase()} yet.
            </span>
            <button
              type="button"
              onClick={onActionClick}
              className="text-xs font-bold text-[#00AA6C] hover:underline cursor-pointer"
            >
              Browse {tripMeta.destination} options →
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {sectionItems.map((item) => {
              const lineTotal = item.unitPrice * item.quantity;
              return (
                <div
                  key={item.cartItemId}
                  className="p-3.5 rounded-xl bg-[#F6F8F6] border border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    {item.imageUrl && (
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-14 h-14 rounded-lg object-cover shrink-0 bg-[#E9EFEA]"
                      />
                    )}
                    <div className="min-w-0">
                      <div className="text-[11px] font-semibold text-[#00AA6C]">
                        {item.city} · {item.selectedDate}
                      </div>
                      <h4 className="text-sm font-display font-bold text-[#002B11] truncate">
                        {item.title}
                      </h4>
                      <p className="text-xs text-[#002B11]/65 truncate">
                        {item.configurationSummary}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0">
                    <div className="inline-flex items-center gap-1 bg-white rounded-full px-1.5 py-0.5 border border-black/10">
                      <button
                        type="button"
                        aria-label={`Decrease quantity for ${item.title}`}
                        onClick={() =>
                          onUpdateQuantity(
                            item.cartItemId,
                            Math.max(1, item.quantity - 1)
                          )
                        }
                        className="w-6 h-6 rounded-full hover:bg-[#F2F2F2] flex items-center justify-center text-[#002B11] cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="text-xs font-mono font-bold text-[#002B11] px-1 tabular-nums">
                        {item.quantity} {item.unitLabel}
                        {item.quantity > 1 ? 's' : ''}
                      </span>
                      <button
                        type="button"
                        aria-label={`Increase quantity for ${item.title}`}
                        onClick={() =>
                          onUpdateQuantity(
                            item.cartItemId,
                            Math.min(250, item.quantity + 1)
                          )
                        }
                        className="w-6 h-6 rounded-full hover:bg-[#F2F2F2] flex items-center justify-center text-[#002B11] cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="text-right min-w-[78px]">
                      <div className="font-mono text-sm font-extrabold text-[#002B11] tabular-nums">
                        ${lineTotal.toLocaleString()}
                      </div>
                      <div className="text-[10px] font-mono text-[#002B11]/55 tabular-nums">
                        @${item.unitPrice}/{item.unitLabel}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onRemoveItem(item.cartItemId)}
                      aria-label={`Remove ${item.title}`}
                      className="p-1.5 rounded-md text-[#002B11]/45 hover:text-red-600 hover:bg-white transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );

  return (
    <div className="bg-white min-h-screen pb-24 lg:pb-16">
      {/* Breadcrumb Bar */}
      <div className="no-print border-b border-black/[0.07] bg-[#F8FAF8]">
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
              <span>ZambiaWay</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#002B11]">
              Plan Your Trip — Trip Bill Workspace
            </span>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenDestinationHub(tripMeta.destination)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white border border-black/15 hover:border-[#00AA6C] text-xs font-bold text-[#002B11] cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5 text-[#00AA6C]" />
              <span>Explore {tripMeta.destination} Listings</span>
            </button>
            {items.length === 0 && (
              <button
                type="button"
                onClick={onLoadSampleTrip}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#EDF8F3] border border-[#00AA6C]/30 text-xs font-bold text-[#002B11] cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#00AA6C]" />
                <span>Load Sample Livingstone Trip</span>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Trip Route & Dates Workspace Header */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-6">
        <div className="rounded-2xl bg-[#002B11] text-white p-6 sm:p-8 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <div className="text-xs font-bold uppercase tracking-widest text-[#34E0A1]">
                Pillar Two · Trip Bill &amp; Itinerary Builder
              </div>
              <h1 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight mt-1">
                My Trip to {tripMeta.destination}
              </h1>
              <p className="text-xs sm:text-sm text-white/80 mt-1">
                Organise stays, transport, activities, dining, and extra travel costs from{' '}
                <strong className="text-white">{tripMeta.startingLocation}</strong> to{' '}
                <strong className="text-white">{tripMeta.destination}</strong> in one live travel budget.
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {(
                [
                  { id: 'itinerary', label: 'Trip Itinerary & Budget' },
                  { id: 'compare', label: 'Compare Options' },
                  {
                    id: 'saved',
                    label: `Saved Trips (${savedTrips.length})`,
                  },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2 rounded-full text-xs font-display font-bold transition-colors cursor-pointer ${
                    activeTab === tab.id
                      ? 'bg-[#34E0A1] text-[#002B11]'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Trip Parameters Grid */}
          <div className="no-print grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-4 border-t border-white/15">
            <label className="block">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-white/65 mb-1">
                Starting Location
              </span>
              <select
                value={tripMeta.startingLocation}
                onChange={(e) =>
                  onUpdateTripMeta({ startingLocation: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl bg-white text-[#002B11] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#34E0A1] cursor-pointer"
              >
                {STARTING_LOCATIONS.map((loc) => (
                  <option key={loc} value={loc}>
                    {loc}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-white/65 mb-1">
                Destination
              </span>
              <select
                value={tripMeta.destination}
                onChange={(e) =>
                  onUpdateTripMeta({ destination: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl bg-white text-[#002B11] text-xs font-bold focus:outline-none focus:ring-2 focus:ring-[#34E0A1] cursor-pointer"
              >
                {DEST_OPTIONS.map((dest) => (
                  <option key={dest} value={dest}>
                    {dest}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-white/65 mb-1">
                Arrival Date
              </span>
              <div className="relative flex items-center bg-white rounded-xl px-3 py-2">
                <Calendar className="w-3.5 h-3.5 text-[#00AA6C] mr-2 shrink-0" />
                <input
                  type="date"
                  value={tripMeta.arrivalDate}
                  onChange={(e) =>
                    onUpdateTripMeta({ arrivalDate: e.target.value })
                  }
                  className="w-full text-xs font-bold text-[#002B11] focus:outline-none"
                />
              </div>
            </label>

            <label className="block">
              <span className="block text-[10px] font-bold uppercase tracking-wider text-white/65 mb-1">
                Departure ({nightsCount}{' '}
                {nightsCount === 1 ? 'night' : 'nights'})
              </span>
              <div className="relative flex items-center bg-white rounded-xl px-3 py-2">
                <Calendar className="w-3.5 h-3.5 text-[#00AA6C] mr-2 shrink-0" />
                <input
                  type="date"
                  value={tripMeta.departureDate}
                  onChange={(e) =>
                    onUpdateTripMeta({ departureDate: e.target.value })
                  }
                  className="w-full text-xs font-bold text-[#002B11] focus:outline-none"
                />
              </div>
            </label>

            <div>
              <span className="block text-[10px] font-bold uppercase tracking-wider text-white/65 mb-1">
                Travellers
              </span>
              <div className="bg-white rounded-xl px-3 py-1.5 flex items-center justify-between text-[#002B11]">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold tabular-nums">
                  <Users className="w-3.5 h-3.5 text-[#00AA6C]" />
                  <span>{tripMeta.adults} adults</span>
                </span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    aria-label="Decrease adults"
                    onClick={() =>
                      onUpdateTripMeta({
                        adults: Math.max(1, tripMeta.adults - 1),
                      })
                    }
                    className="w-6 h-6 rounded-full hover:bg-[#F2F2F2] flex items-center justify-center cursor-pointer"
                  >
                    <Minus className="w-3 h-3" />
                  </button>
                  <button
                    type="button"
                    aria-label="Increase adults"
                    onClick={() =>
                      onUpdateTripMeta({
                        adults: Math.min(20, tripMeta.adults + 1),
                      })
                    }
                    className="w-6 h-6 rounded-full hover:bg-[#F2F2F2] flex items-center justify-center cursor-pointer"
                  >
                    <Plus className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Split: 5-Category Planner (Left) + Sticky Budget Summary (Right) */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-8 space-y-6">
          {activeTab === 'itinerary' && (
            <>
              {/* 1. Accommodation */}
              {renderSectionItems(
                '1. Accommodation',
                'Hotels, safari lodges, camps and guest houses',
                <BedDouble className="w-4 h-4" />,
                groupedItems.accommodation,
                groupedItems.accommodation.length > 0
                  ? 'Change Accommodation'
                  : 'Add Accommodation',
                () => onNavigateDirectoryPage('places-to-stay'),
                categoryTotals.accommodation
              )}

              {/* 2. Transport */}
              {renderSectionItems(
                '2. Transport',
                'Flights, airport transfers, 4x4 car rentals and intercity shuttles',
                <Car className="w-4 h-4" />,
                groupedItems.transport,
                'Add Transport',
                () => onNavigateDirectoryPage('transport'),
                categoryTotals.transport
              )}

              {/* 3. Activities & Experiences */}
              {renderSectionItems(
                '3. Activities & Experiences',
                'Safaris, river cruises, waterfalls, cultural villages and heritage tours',
                <Compass className="w-4 h-4" />,
                groupedItems.activities,
                'Add Another Activity',
                () => onNavigateDirectoryPage('top-things-to-do'),
                categoryTotals.activities
              )}

              {/* 4. Restaurants */}
              {renderSectionItems(
                '4. Restaurants',
                'Table reservations, starlit bomas, lunches and cafés',
                <Utensils className="w-4 h-4" />,
                groupedItems.restaurants,
                'Add Restaurant',
                () => onNavigateDirectoryPage('restaurants'),
                categoryTotals.restaurants
              )}

              {/* 5. Additional Expenses */}
              <section className="rounded-2xl border border-black/[0.08] bg-white overflow-hidden">
                <div className="px-5 py-4 border-b border-black/[0.06] bg-[#FAFAFA] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-[#EDF8F3] border border-[#00AA6C]/25 flex items-center justify-center text-[#00AA6C] shrink-0">
                      <Wallet className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-base font-display font-bold text-[#002B11]">
                        5. Additional Expenses
                      </h3>
                      <p className="text-xs text-[#002B11]/60">
                        Fuel, national park entry fees, border visas, conservation levies and miscellaneous costs
                      </p>
                    </div>
                  </div>
                  <span className="font-mono text-sm font-extrabold text-[#002B11] tabular-nums">
                    ${categoryTotals.additional.toLocaleString()}
                  </span>
                </div>

                <div className="p-4 sm:p-5 space-y-4">
                  {/* Existing Custom Expenses */}
                  {customExpenses.length > 0 && (
                    <div className="space-y-2.5">
                      {customExpenses.map((exp) => (
                        <div
                          key={exp.id}
                          className="p-3.5 rounded-xl bg-[#F6F8F6] border border-black/[0.06] flex flex-wrap items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-[#00AA6C]">
                              {exp.categoryLabel}
                            </div>
                            <h4 className="text-sm font-display font-bold text-[#002B11]">
                              {exp.title}
                            </h4>
                          </div>

                          <div className="flex items-center gap-3 shrink-0">
                            <div className="inline-flex items-center gap-1 bg-white rounded-full px-1.5 py-0.5 border border-black/10">
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateCustomExpenseQty(
                                    exp.id,
                                    Math.max(1, exp.quantity - 1)
                                  )
                                }
                                className="w-6 h-6 rounded-full hover:bg-[#F2F2F2] flex items-center justify-center cursor-pointer"
                              >
                                <Minus className="w-3 h-3" />
                              </button>
                              <span className="text-xs font-mono font-bold px-1.5 tabular-nums">
                                {exp.quantity}x
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateCustomExpenseQty(
                                    exp.id,
                                    Math.min(50, exp.quantity + 1)
                                  )
                                }
                                className="w-6 h-6 rounded-full hover:bg-[#F2F2F2] flex items-center justify-center cursor-pointer"
                              >
                                <Plus className="w-3 h-3" />
                              </button>
                            </div>
                            <span className="font-mono text-sm font-extrabold text-[#002B11] tabular-nums min-w-[68px] text-right">
                              ${(exp.unitPrice * exp.quantity).toLocaleString()}
                            </span>
                            <button
                              type="button"
                              onClick={() => onRemoveCustomExpense(exp.id)}
                              aria-label={`Remove ${exp.title}`}
                              className="p-1.5 rounded-md text-[#002B11]/45 hover:text-red-600 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Quick Presets */}
                  <div className="space-y-2">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-[#002B11]/55">
                      Quick Add Common Zambian Travel Costs
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {QUICK_EXPENSE_PRESETS.map((preset) => (
                        <button
                          key={preset.title}
                          type="button"
                          onClick={() =>
                            onAddCustomExpense({
                              title: preset.title,
                              categoryLabel: preset.categoryLabel,
                              unitPrice: preset.unitPrice,
                              quantity:
                                preset.categoryLabel === 'Park Entry Fees'
                                  ? tripMeta.adults
                                  : 1,
                            })
                          }
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#F2F2F2] hover:bg-[#E7F4EC] text-xs font-semibold text-[#002B11] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3 h-3 text-[#00AA6C]" />
                          <span>{preset.title}</span>
                          <span className="font-mono text-[#00AA6C] tabular-nums">
                            (${preset.unitPrice})
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Custom Expense Form */}
                  <form
                    onSubmit={handleExpenseSubmit}
                    className="no-print pt-3 border-t border-black/[0.06] grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end"
                  >
                    <label className="sm:col-span-5 block">
                      <span className="block text-[11px] font-semibold text-[#002B11]/70 mb-1">
                        Expense Description
                      </span>
                      <input
                        type="text"
                        value={expTitle}
                        onChange={(e) => setExpTitle(e.target.value)}
                        placeholder="e.g., Fuel Lusaka to Livingstone"
                        className="w-full px-3 py-2 rounded-xl border border-black/15 text-xs text-[#002B11] focus:outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </label>
                    <label className="sm:col-span-3 block">
                      <span className="block text-[11px] font-semibold text-[#002B11]/70 mb-1">
                        Type
                      </span>
                      <select
                        value={expCategory}
                        onChange={(e) => setExpCategory(e.target.value)}
                        className="w-full px-2.5 py-2 rounded-xl border border-black/15 text-xs font-semibold text-[#002B11] bg-white focus:outline-none"
                      >
                        <option value="Park Entry Fees">Park Entry Fees</option>
                        <option value="Fuel & Tolls">Fuel &amp; Tolls</option>
                        <option value="Travel Documentation">Visas &amp; Levies</option>
                        <option value="Equipment & Gear">Gear &amp; Tips</option>
                        <option value="Other Expense">Other Expense</option>
                      </select>
                    </label>
                    <label className="sm:col-span-2 block">
                      <span className="block text-[11px] font-semibold text-[#002B11]/70 mb-1">
                        USD ($)
                      </span>
                      <input
                        type="number"
                        min={1}
                        step="1"
                        value={expPrice}
                        onChange={(e) => setExpPrice(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl border border-black/15 text-xs font-mono text-[#002B11] focus:outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                    </label>
                    <div className="sm:col-span-2">
                      <button
                        type="submit"
                        className="w-full py-2 px-3 rounded-xl bg-[#002B11] hover:bg-[#003D18] text-white text-xs font-bold cursor-pointer"
                      >
                        Add Cost
                      </button>
                    </div>
                  </form>
                </div>
              </section>
            </>
          )}

          {activeTab === 'compare' && (
            <div className="space-y-8">
              <div className="rounded-2xl bg-[#F6F8F6] border border-black/[0.07] p-5 flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-display font-bold text-[#002B11] flex items-center gap-2">
                    <Scale className="w-5 h-5 text-[#00AA6C]" />
                    <span>
                      Compare {compareBundle.destinationName} Options Side-by-Side
                    </span>
                  </h2>
                  <p className="text-xs text-[#002B11]/65 mt-0.5">
                    Compare nightly rates, transport tariffs, and experiences before adding or swapping in your Trip Bill.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('itinerary')}
                  className="text-xs font-bold text-[#00AA6C] hover:underline cursor-pointer"
                >
                  Back to My Itinerary →
                </button>
              </div>

              {/* Stays Comparison */}
              <div className="space-y-3">
                <h3 className="text-base font-display font-bold text-[#002B11]">
                  Accommodation Comparison ({compareBundle.destinationName})
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {compareBundle.stays.slice(0, 6).map((stay) => {
                    const listing = accommodationToListing(stay);
                    const rate = stay.pricePerNight ?? listing.basePrice;
                    return (
                      <div
                        key={`cmp-${stay.id}`}
                        className="rounded-2xl border border-black/[0.08] bg-white p-4 flex flex-col justify-between gap-3"
                      >
                        <div className="space-y-1.5">
                          <div className="text-[11px] font-bold text-[#00AA6C]">
                            {stay.propertyType} ·{' '}
                            {stay.starClass ? `${stay.starClass}-Star` : 'Verified'}
                          </div>
                          <h4 className="text-sm font-display font-bold text-[#002B11]">
                            {stay.name}
                          </h4>
                          <div className="text-xs text-[#002B11]/65 tabular-nums">
                            Rating: {stay.rating > 0 ? `${stay.rating.toFixed(1)} (${stay.reviewCount} reviews)` : 'New listing'}
                          </div>
                          <div className="text-xs text-[#002B11]/75">
                            Est. {nightsCount} nights:{' '}
                            <strong className="font-mono text-[#002B11] tabular-nums">
                              ${(rate * nightsCount).toLocaleString()}
                            </strong>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 pt-2 border-t border-black/[0.06]">
                          <button
                            type="button"
                            onClick={() => onSelectListing(listing)}
                            className="flex-1 py-2 rounded-full border border-black/15 text-[11px] font-bold text-[#002B11] cursor-pointer"
                          >
                            Details
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onQuickAddToTrip({
                                listingId: stay.id,
                                category: 'accommodation',
                                title: stay.name,
                                city: (stay.city || tripMeta.destination) as ListingCity,
                                imageUrl: stay.images[0],
                                unitPrice: rate,
                                quantity: nightsCount,
                                unitLabel: 'night',
                                configurationSummary: `${stay.propertyType} · Check-in ${tripMeta.arrivalDate}`,
                                selectedDate: tripMeta.arrivalDate,
                                selectedOptionName: stay.propertyType,
                              })
                            }
                            className="flex-1 py-2 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white text-[11px] font-extrabold cursor-pointer"
                          >
                            Add (${rate}/n)
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Transport & Activities Comparison */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="text-base font-display font-bold text-[#002B11]">
                    Transport Options
                  </h3>
                  <div className="space-y-2.5">
                    {compareBundle.transport.slice(0, 4).map((tr) => {
                      const listing = transportProviderToListing(tr);
                      const unitPrice = tr.priceAmount ?? (listing.basePrice || 75);
                      return (
                        <div
                          key={`cmp-tr-${tr.id}`}
                          className="p-3.5 rounded-xl border border-black/[0.08] bg-white flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="text-[11px] font-bold text-[#00AA6C]">
                              {tr.primaryCategoryLabel}
                            </div>
                            <div className="text-sm font-bold text-[#002B11] truncate">
                              {tr.name}
                            </div>
                          </div>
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
                                configurationSummary: `${tr.primaryCategoryLabel} · ${tripMeta.arrivalDate}`,
                                selectedDate: tripMeta.arrivalDate,
                              })
                            }
                            className="px-3.5 py-1.5 rounded-full bg-[#34E0A1] text-[#002B11] text-xs font-extrabold shrink-0 cursor-pointer tabular-nums"
                          >
                            Add ${unitPrice}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-3">
                  <h3 className="text-base font-display font-bold text-[#002B11]">
                    Top Activities &amp; Safaris
                  </h3>
                  <div className="space-y-2.5">
                    {compareBundle.thingsToDo.slice(0, 4).map((entry) => {
                      const d = topAttractionToDiscoveryItem(entry);
                      return (
                        <div
                          key={`cmp-act-${entry.id}`}
                          className="p-3.5 rounded-xl border border-black/[0.08] bg-white flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <div className="text-[11px] font-bold text-[#00AA6C]">
                              {entry.categoryLabel}
                            </div>
                            <div className="text-sm font-bold text-[#002B11] truncate">
                              {entry.name}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onQuickAddToTrip({
                                listingId: entry.id,
                                category: d.bookingCategory,
                                title: entry.name,
                                city: compareBundle.destinationName as ListingCity,
                                imageUrl: entry.imageUrl,
                                unitPrice: d.estimatedPrice,
                                quantity: tripMeta.adults,
                                unitLabel: d.unitLabel,
                                configurationSummary: `${entry.categoryLabel} · ${tripMeta.arrivalDate}`,
                                selectedDate: tripMeta.arrivalDate,
                              })
                            }
                            className="px-3.5 py-1.5 rounded-full bg-[#34E0A1] text-[#002B11] text-xs font-extrabold shrink-0 cursor-pointer tabular-nums"
                          >
                            Add ${d.estimatedPrice}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Restaurants Quick Pick */}
              {compareBundle.restaurants.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-base font-display font-bold text-[#002B11]">
                    Dining Options ({compareBundle.destinationName})
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {compareBundle.restaurants.slice(0, 3).map((r) => {
                      const rl = restaurantToListing(r);
                      const unitPrice = r.diningOptions[0]?.unitPrice || 25;
                      return (
                        <div
                          key={`cmp-res-${r.id}`}
                          className="p-3.5 rounded-xl border border-black/[0.08] bg-white flex items-center justify-between gap-2"
                        >
                          <div className="min-w-0">
                            <div className="text-xs font-bold text-[#002B11] truncate">
                              {r.name}
                            </div>
                            <div className="text-[11px] text-[#002B11]/60 truncate">
                              {r.cuisineLabel}
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              onQuickAddToTrip({
                                listingId: r.id,
                                category: 'restaurants',
                                title: r.name,
                                city: rl.city,
                                imageUrl: r.images[0],
                                unitPrice,
                                quantity: tripMeta.adults,
                                unitLabel: 'guest',
                                configurationSummary: `${r.cuisineLabel} · ${tripMeta.arrivalDate}`,
                                selectedDate: tripMeta.arrivalDate,
                              })
                            }
                            className="px-3 py-1.5 rounded-full bg-[#34E0A1] text-[#002B11] text-xs font-extrabold shrink-0 cursor-pointer tabular-nums"
                          >
                            Add ${unitPrice}
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'saved' && (
            <div className="space-y-5">
              <div className="rounded-2xl border border-black/[0.08] bg-[#FAFAFA] p-5">
                <h2 className="text-lg font-display font-bold text-[#002B11] mb-1">
                  Save Current Trip Plan
                </h2>
                <p className="text-xs text-[#002B11]/65 mb-3">
                  Store your {tripMeta.startingLocation} → {tripMeta.destination} itinerary and budget locally so you can compare or switch between multiple Zambia routes.
                </p>
                <form
                  onSubmit={handleSaveSubmit}
                  className="flex flex-col sm:flex-row gap-2.5"
                >
                  <input
                    type="text"
                    value={saveName}
                    onChange={(e) => setSaveName(e.target.value)}
                    placeholder={`e.g., ${tripMeta.destination} December Safari`}
                    className="flex-1 px-4 py-2.5 rounded-full bg-white border border-black/15 text-xs text-[#002B11] focus:outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 px-5 py-2.5 rounded-full bg-[#002B11] hover:bg-[#003D18] text-white text-xs font-bold cursor-pointer"
                  >
                    <BookmarkCheck className="w-4 h-4 text-[#34E0A1]" />
                    <span>Save Trip</span>
                  </button>
                </form>
              </div>

              {savedTrips.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-black/15 p-10 text-center text-sm text-[#002B11]/65">
                  No saved trips yet. Build an itinerary and click Save Trip above.
                </div>
              ) : (
                <div className="space-y-3">
                  {savedTrips.map((plan) => {
                    const estSum =
                      plan.items.reduce(
                        (acc, i) => acc + i.unitPrice * i.quantity,
                        0
                      ) +
                      plan.customExpenses.reduce(
                        (acc, e) => acc + e.unitPrice * e.quantity,
                        0
                      );
                    return (
                      <div
                        key={plan.id}
                        className="p-4 sm:p-5 rounded-2xl border border-black/[0.08] bg-white flex flex-wrap items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="text-[11px] font-bold text-[#00AA6C]">
                            {plan.meta.startingLocation} → {plan.meta.destination} ·{' '}
                            {plan.meta.arrivalDate} to {plan.meta.departureDate}
                          </div>
                          <h3 className="text-base font-display font-bold text-[#002B11]">
                            {plan.name}
                          </h3>
                          <p className="text-xs text-[#002B11]/65 tabular-nums">
                            {plan.items.length} bookings · {plan.customExpenses.length} extra costs · Saved {plan.savedAt} · Est. ${estSum.toLocaleString()}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              onLoadSavedTrip(plan.id);
                              setActiveTab('itinerary');
                            }}
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white text-xs font-extrabold cursor-pointer"
                          >
                            <FolderOpen className="w-3.5 h-3.5" />
                            <span>Open Trip</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteSavedTrip(plan.id)}
                            aria-label={`Delete ${plan.name}`}
                            className="p-2 rounded-full border border-black/10 text-[#002B11]/55 hover:text-red-600 cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Sticky: Your Trip Summary & Financial States */}
        <aside className="lg:col-span-4 sticky top-20 space-y-4">
          <div className="rounded-2xl border border-black/[0.09] bg-white shadow-sm overflow-hidden">
            <div className="px-5 py-4 border-b border-black/[0.08] bg-[#FAFAFA] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ReceiptText className="w-4 h-4 text-[#00AA6C]" />
                <h2 className="text-base font-display font-extrabold text-[#002B11]">
                  Your Trip Summary
                </h2>
              </div>
              <span className="text-xs font-mono font-bold text-[#00AA6C] tabular-nums">
                {items.length + customExpenses.length} items
              </span>
            </div>

            <div className="p-5 space-y-4">
              {/* Category Breakdown */}
              <div className="space-y-2 text-xs">
                <div className="flex justify-between text-[#002B11]/80">
                  <span>Accommodation</span>
                  <span className="font-mono font-bold tabular-nums">
                    ${categoryTotals.accommodation.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-[#002B11]/80">
                  <span>Transport</span>
                  <span className="font-mono font-bold tabular-nums">
                    ${categoryTotals.transport.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-[#002B11]/80">
                  <span>Activities &amp; Experiences</span>
                  <span className="font-mono font-bold tabular-nums">
                    ${categoryTotals.activities.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-[#002B11]/80">
                  <span>Restaurants</span>
                  <span className="font-mono font-bold tabular-nums">
                    ${categoryTotals.restaurants.toLocaleString()}
                  </span>
                </div>
                <div className="flex justify-between text-[#002B11]/80">
                  <span>Additional Expenses</span>
                  <span className="font-mono font-bold tabular-nums">
                    ${categoryTotals.additional.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Promo Code */}
              <div className="no-print pt-3 border-t border-black/[0.06]">
                {promo ? (
                  <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#EDF8F3] border border-[#00AA6C]/30 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-mono font-bold text-[#002B11]">
                      <Tag className="w-3.5 h-3.5 text-[#00AA6C]" />
                      {promo.code}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onRemovePromo();
                        setPromoFeedback(null);
                      }}
                      className="text-[#002B11]/70 hover:text-[#002B11] font-semibold cursor-pointer"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handlePromoSubmit} className="space-y-1">
                    <div className="flex gap-1.5">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Promo (ZAMBIA10)"
                        className="flex-1 min-w-0 px-3 py-1.5 rounded-xl border border-black/15 text-xs font-mono uppercase placeholder:normal-case placeholder:font-sans focus:outline-none focus:ring-2 focus:ring-[#00AA6C]"
                      />
                      <button
                        type="submit"
                        className="px-3 py-1.5 rounded-xl bg-[#002B11] text-white text-xs font-bold cursor-pointer"
                      >
                        Apply
                      </button>
                    </div>
                    {promoFeedback && (
                      <p
                        className={`text-[11px] ${
                          promoFeedback.ok ? 'text-[#00AA6C]' : 'text-red-600'
                        }`}
                      >
                        {promoFeedback.message}
                      </p>
                    )}
                  </form>
                )}
              </div>

              {/* Subtotal / Discount / Levy */}
              <div className="pt-3 border-t border-black/[0.06] space-y-1.5 text-xs">
                <div className="flex justify-between text-[#002B11]/75">
                  <span>Combined Subtotal</span>
                  <span className="font-mono font-semibold tabular-nums">
                    ${(subtotal + customExpensesTotal).toFixed(2)}
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-[#00AA6C] font-semibold">
                    <span>Promo Discount ({promo?.code})</span>
                    <span className="font-mono tabular-nums">
                      -${discountAmount.toFixed(2)}
                    </span>
                  </div>
                )}
                <div className="flex items-center justify-between text-[#002B11]/75">
                  <label className="inline-flex items-center gap-1.5">
                    <span>Taxes &amp; Levy</span>
                    <select
                      value={taxRatePercent}
                      onChange={(e) => onChangeTaxRate(Number(e.target.value))}
                      className="bg-white border border-black/15 rounded px-1.5 py-0.5 text-[11px] font-mono font-semibold text-[#002B11]"
                    >
                      <option value={0}>0%</option>
                      <option value={10}>10% Levy</option>
                      <option value={16}>16% VAT</option>
                    </select>
                  </label>
                  <span className="font-mono font-semibold tabular-nums">
                    ${taxAmount.toFixed(2)}
                  </span>
                </div>
              </div>

              {/* Five Financial States Clarity Panel */}
              <div className="p-3.5 rounded-xl bg-[#F6F8F6] border border-black/[0.07] space-y-2 text-xs">
                <div className="flex items-baseline justify-between">
                  <span className="font-display font-bold text-[#002B11]">
                    Estimated Trip Budget
                  </span>
                  <span className="text-xl font-display font-extrabold text-[#002B11] tabular-nums">
                    ${grandTotal.toLocaleString(undefined, {
                      minimumFractionDigits: 2,
                      maximumFractionDigits: 2,
                    })}
                  </span>
                </div>
                <div className="pt-2 border-t border-black/[0.06] space-y-1 text-[11px] text-[#002B11]/70">
                  <div className="flex justify-between">
                    <span>Supplier-Quoted Price</span>
                    <span className="font-mono font-semibold text-[#002B11] tabular-nums">
                      {latestBookingRequest?.quotedTotal !== null &&
                      latestBookingRequest?.quotedTotal !== undefined
                        ? `$${latestBookingRequest.quotedTotal.toFixed(2)}`
                        : 'Pending request'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Confirmed Booking Price</span>
                    <span className="font-mono font-semibold text-[#002B11] tabular-nums">
                      {latestBookingRequest?.confirmedTotal !== null &&
                      latestBookingRequest?.confirmedTotal !== undefined
                        ? `$${latestBookingRequest.confirmedTotal.toFixed(2)}`
                        : 'Pending supplier'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Amount Paid</span>
                    <span className="font-mono font-semibold text-[#00AA6C] tabular-nums">
                      ${(latestBookingRequest?.totalPaid ?? 0).toFixed(2)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Outstanding Balance</span>
                    <span className="font-mono font-semibold text-[#002B11] tabular-nums">
                      ${(
                        latestBookingRequest?.outstandingBalance ?? grandTotal
                      ).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="no-print space-y-2.5">
                <button
                  type="button"
                  disabled={items.length === 0 && customExpenses.length === 0}
                  onClick={onProceedToBooking}
                  className="w-full py-3 px-4 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] disabled:bg-[#E5E5E5] disabled:text-[#002B11]/40 text-[#002B11] hover:text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:cursor-not-allowed"
                >
                  <span>Proceed to Booking</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      onSaveTripPlan(
                        `${tripMeta.destination} Trip (${tripMeta.arrivalDate})`
                      )
                    }
                    className="py-2 px-2 rounded-full border border-black/15 hover:border-[#002B11] text-[11px] font-bold text-[#002B11] inline-flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Check className="w-3 h-3 text-[#00AA6C]" />
                    <span>Save Trip</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleShareItinerary}
                    className="py-2 px-2 rounded-full border border-black/15 hover:border-[#002B11] text-[11px] font-bold text-[#002B11] inline-flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Share2 className="w-3 h-3 text-[#00AA6C]" />
                    <span>Share</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="py-2 px-2 rounded-full border border-black/15 hover:border-[#002B11] text-[11px] font-bold text-[#002B11] inline-flex items-center justify-center gap-1 cursor-pointer"
                  >
                    <Printer className="w-3 h-3 text-[#00AA6C]" />
                    <span>Print</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};
