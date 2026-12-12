export type BookingCategory =
  | 'accommodation'
  | 'transport'
  | 'tours-safaris'
  | 'restaurants'
  | 'adventure'
  | 'wildlife'
  | 'attractions'
  | 'culture'
  | 'events'
  | 'wellness';

export type CategoryFilter = 'all' | BookingCategory;

export const POPULAR_DESTINATIONS = [
  'Livingstone',
  'South Luangwa',
  'Lusaka',
  'Lower Zambezi',
  'Siavonga',
  'Kafue National Park',
] as const;

export const CITIES_AND_TOWNS_DESTINATIONS = [
  'Chingola',
  'Chipata',
  'Choma',
  'Kabwe',
  'Kafue',
  'Kasama',
  'Kawambwa',
  'Kitwe',
  'Lusaka',
  'Mbala',
  'Mongu',
  'Mpulungu',
  'Mwinilunga',
  'Ndola',
  'Samfya',
  'Serenje',
  'Solwezi',
] as const;

export const PARKS_AND_NATURAL_DESTINATIONS = [
  'Bangweulu Wetlands',
  'Kafue National Park',
  'Kapishya Hot Springs',
  'Kasaba Bay',
  'Kasanka National Park',
  'Lake Bangweulu',
  'Lake Kariba',
  'Liuwa Plain National Park',
  'Lower Zambezi National Park',
  'Mosi-oa-Tunya National Park',
  'North Luangwa',
  'Nsumbu National Park',
  'Sioma / Ngonye Falls',
  'South Luangwa National Park (Mfuwe)',
  'Victoria Falls (Zambia side)',
] as const;

export const ZAMBIA_DESTINATIONS = [
  ...POPULAR_DESTINATIONS,
  ...CITIES_AND_TOWNS_DESTINATIONS,
  ...PARKS_AND_NATURAL_DESTINATIONS,
] as const;

export type ZambiaDestination = (typeof ZAMBIA_DESTINATIONS)[number];

export type CityFilter = 'All Zambia' | ZambiaDestination;

export type ListingCity = 'Livingstone' | 'Lusaka' | 'South Luangwa' | ZambiaDestination;

export type QuickFilterKey =
  | 'top-rated'
  | 'budget-friendly'
  | 'luxury'
  | 'free-cancellation';

export type ArtworkVariant =
  | 'hotel-lusaka'
  | 'cabin-livingstone'
  | 'guesthouse-lusaka'
  | 'transfer-lun'
  | 'transfer-mfu'
  | 'car-hire-4x4'
  | 'safari-luangwa'
  | 'tour-kafue-package'
  | 'cafe-lusaka'
  | 'boma-livingstone'
  | 'bistro-luangwa'
  | 'hiking-batoka'
  | 'walking-safari'
  | 'birding-luangwa'
  | 'devils-pool-falls'
  | 'lusaka-park'
  | 'museum-livingstone'
  | 'conference-mulungushi'
  | 'stargazing-retreat';

export interface DirectoryCategoryMeta {
  id: BookingCategory;
  number: string;
  label: string;
  shortLabel: string;
  scopeDescription: string;
}

export interface Review {
  id: string;
  author: string;
  origin: string;
  date: string;
  rating: number;
  title: string;
  comment: string;
}

export interface RoomOption {
  id: string;
  name: string;
  bedConfig: string;
  maxGuests: number;
  nightlyRate: number;
}

export interface PackageOption {
  id: string;
  name: string;
  description: string;
  unitPrice: number;
}

export interface Listing {
  id: string;
  category: BookingCategory;
  subcategory: string;
  city: ListingCity;
  neighborhood: string;
  title: string;
  subtitle: string;
  description: string;
  rating: number;
  reviewCount: number;
  basePrice: number;
  priceUnitLabel: string; // e.g., 'night', 'vehicle', 'day', 'traveler', 'guest', 'delegate'
  imageUrl?: string;
  artworkVariant?: ArtworkVariant;
  tags: QuickFilterKey[];
  freeCancellation: boolean;
  highlights: string[];
  inclusions: string[];
  reviews: Review[];
  // Category-specific metadata
  roomOptions?: RoomOption[];
  packageOptions?: PackageOption[];
  routeSummary?: string;
  airportCode?: string;
  destinationShort?: string;
  luggageCapacity?: string;
  passengerCapacity?: number;
  roundTripPrice?: number;
  isCarHire?: boolean;
  duration?: string;
  cuisine?: string;
  timeSlots?: string[];
  venueCapacity?: string;
  officialStarRating?: number;
  bestValueRank?: number;
  benefits?: string[];
  verificationNote?: string;
  isIndicativeRate?: boolean;
}

export interface SearchCriteria {
  city: CityFilter;
  checkIn: string;
  checkOut: string;
  guests: number;
  query: string;
}

export interface TripItem {
  cartItemId: string;
  listingId: string;
  category: BookingCategory;
  title: string;
  city: ListingCity;
  imageUrl?: string;
  artworkVariant?: ArtworkVariant;
  unitPrice: number;
  quantity: number;
  unitLabel: string;
  configurationSummary: string;
  selectedDate: string;
  selectedOptionName?: string;
  tripDirection?: 'one-way' | 'round-trip';
  timeSlot?: string;
}

export interface PromoCodeState {
  code: string;
  label: string;
  discountType: 'percent' | 'fixed';
  value: number;
}

export interface TravelerDetails {
  fullName: string;
  email: string;
  phone: string;
  flightOrNotes: string;
}

export interface BookingConfirmation {
  referenceNumber: string;
  bookedAt: string;
  traveler: TravelerDetails;
  items: TripItem[];
  subtotal: number;
  discountAmount: number;
  promoCodeApplied: string | null;
  taxRatePercent: number;
  taxAmount: number;
  grandTotal: number;
}

export interface TripPlannerMeta {
  startingLocation: string;
  destination: string;
  arrivalDate: string;
  departureDate: string;
  adults: number;
  children: number;
  tripName: string;
  notes: string;
}

export interface CustomTripExpense {
  id: string;
  title: string;
  categoryLabel: string;
  unitPrice: number;
  quantity: number;
  notes?: string;
}

export interface SavedTripPlan {
  id: string;
  name: string;
  savedAt: string;
  meta: TripPlannerMeta;
  items: TripItem[];
  customExpenses: CustomTripExpense[];
  promo: PromoCodeState | null;
  taxRatePercent: number;
}

export type BookingWorkflowStatus =
  | 'Request Submitted'
  | 'Awaiting Supplier Confirmation'
  | 'Quotation Ready'
  | 'Awaiting Customer Payment'
  | 'Payment Received'
  | 'Booking Confirmed'
  | 'Booking Cancelled';

export type AvailabilityStatus =
  | 'Pending Check'
  | 'Available'
  | 'Limited Availability'
  | 'On Request'
  | 'Unavailable';

export type PillarBookingGroup =
  | 'accommodation'
  | 'transport'
  | 'tours-safaris'
  | 'restaurants';

export interface SupplierBookingItem {
  id: string;
  sourceItemId: string;
  title: string;
  supplierName: string;
  city: string;
  category: BookingCategory;
  pillarBookingGroup: PillarBookingGroup;
  date: string;
  quantity: number;
  unitLabel: string;
  configurationSummary: string;
  estimatedAmount: number;
  quotedAmount: number | null;
  confirmedAmount: number | null;
  amountPaid: number;
  availabilityStatus: AvailabilityStatus;
  bookingStatus: BookingWorkflowStatus;
  supplierReference: string;
  supplierNote?: string;
}

export interface CoordinatedBookingRequest {
  requestRef: string;
  submittedAt: string;
  lastUpdatedAt: string;
  tripMeta: TripPlannerMeta;
  traveler: TravelerDetails;
  supplierItems: SupplierBookingItem[];
  customExpenses: CustomTripExpense[];
  promoCodeApplied: string | null;
  discountAmount: number;
  taxRatePercent: number;
  taxAmount: number;
  estimatedTotal: number;
  quotedTotal: number | null;
  confirmedTotal: number | null;
  totalPaid: number;
  outstandingBalance: number;
  overallStatus: BookingWorkflowStatus;
}

