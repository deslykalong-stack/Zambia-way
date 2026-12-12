import React, { useMemo, useRef } from 'react';
import {
  ArrowRight,
  Award,
  BedDouble,
  Car,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Gem,
  Heart,
  Info,
  Landmark,
  MapPin,
  MessageSquareText,
  MoonStar,
  Palette,
  Star,
  Trees,
  Users,
  Utensils,
} from 'lucide-react';
import {
  CATEGORY_LABELS,
  PLACES_TO_STAY_LISTINGS,
  TRANSPORT_SERVICES_LISTINGS,
} from '../data/catalog';
import {
  FEATURED_RESTAURANTS,
  RestaurantEntry,
  getRestaurantOpenStatus,
} from '../data/restaurantsData';
import {
  BEST_CITIES_ZAMBIA,
  DestinationHighlight,
  DiscoveryItem,
  ESSENTIALS_CATEGORIES,
  EssentialsFilterId,
  FORUM_DISCUSSIONS,
  ForumDiscussion,
  GREAT_OUTDOORS_COLLECTION,
  HIGH_OCTANE_COLLECTION,
  RESORTS_COLLECTION,
  THINGS_TO_DO_ATTRACTIONS,
  ZAMBIA_TRAVEL_TIPS,
} from '../data/discoveryData';
import { LOADED_ATTRACTIONS } from '../data/topAttractionsData';
import { CategoryFilter, Listing } from '../types/booking';
import { BubbleRating } from './BubbleRating';
import { DiscoveryArtwork } from './DiscoveryArtwork';

export type SeeAllSectionType =
  | 'essentials'
  | 'things-to-do'
  | 'forums'
  | 'high-octane'
  | 'resorts'
  | 'great-outdoors';

const ESSENTIAL_ICONS: Record<EssentialsFilterId, React.ReactNode> = {
  'travelers-choice': <Award className="w-4 h-4 shrink-0" />,
  'family-friendly': <Users className="w-4 h-4 shrink-0" />,
  'hidden-gems': <Gem className="w-4 h-4 shrink-0" />,
  museums: <Landmark className="w-4 h-4 shrink-0" />,
  outdoors: <Trees className="w-4 h-4 shrink-0" />,
  'arts-theater': <Palette className="w-4 h-4 shrink-0" />,
  nightlife: <MoonStar className="w-4 h-4 shrink-0" />,
};

interface DiscoverySectionsProps {
  activeEssential: EssentialsFilterId;
  onSelectEssential: (id: EssentialsFilterId) => void;
  favouriteIds: Set<string>;
  onToggleFavourite: (id: string) => void;
  onSelectDiscoveryItem: (item: DiscoveryItem) => void;
  onOpenSeeAll: (section: SeeAllSectionType) => void;
  onSelectForum: (thread: ForumDiscussion) => void;
  onSelectDestination: (destination: DestinationHighlight) => void;
  onExploreSponsored: () => void;
  onBrowseAllDirectory: () => void;
  onOpenTopThingsToDo: () => void;
  onOpenAccommodationPage: () => void;
  onSelectAccommodationListing: (listing: Listing) => void;
  onOpenRestaurantsPage: () => void;
  onSelectRestaurant: (restaurant: RestaurantEntry) => void;
  onOpenTransportPage?: () => void;
  onOpenTripPlanner?: () => void;
  onOpenBookingsDashboard?: () => void;
  activeCategory?: CategoryFilter;
  onSelectCategory?: (category: CategoryFilter) => void;
}

interface DiscoveryCardProps {
  item: DiscoveryItem;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
  onSelect: (item: DiscoveryItem) => void;
  showStarBadge?: boolean;
  className?: string;
}

export const DiscoveryItemCard: React.FC<DiscoveryCardProps> = ({
  item,
  isFavourite,
  onToggleFavourite,
  onSelect,
  showStarBadge = false,
  className = '',
}) => {
  return (
    <article
      className={`group bg-white rounded-2xl border border-black/[0.08] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-black/15 ${className}`}
    >
      <div className="relative">
        <button
          type="button"
          onClick={() => onSelect(item)}
          className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C]"
        >
          <DiscoveryArtwork
            title={item.title}
            imageUrl={item.imageUrl}
            artworkKey={item.artworkKey}
            aspectClass="aspect-[4/3]"
          />
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavourite(item.id);
          }}
          aria-pressed={isFavourite}
          aria-label={
            isFavourite
              ? `Remove ${item.title} from favourites`
              : `Save ${item.title} to favourites`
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
      </div>

      <div
        onClick={() => onSelect(item)}
        className="p-4 flex-1 flex flex-col justify-between gap-3 cursor-pointer"
      >
        <div className="space-y-1.5">
          <h3 className="text-[15px] font-display font-bold text-[#002B11] leading-snug line-clamp-2 group-hover:text-[#00AA6C] transition-colors">
            {item.title}
          </h3>

          <div className="flex items-center gap-2 flex-wrap">
            {showStarBadge && (
              <span className="inline-flex items-center gap-0.5 text-xs font-bold text-[#002B11] tabular-nums">
                <Star className="w-3.5 h-3.5 text-[#00AA6C] fill-[#00AA6C]" />
              </span>
            )}
            <BubbleRating
              rating={item.rating}
              reviewCount={item.reviewCount}
              size="sm"
            />
          </div>

          <p className="text-xs text-[#002B11]/65 leading-relaxed line-clamp-2">
            {item.category} · {item.location}
          </p>
        </div>

        <div className="pt-2.5 border-t border-black/[0.06] flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#002B11] tabular-nums">
            From ${item.estimatedPrice}{' '}
            <span className="font-normal text-[#002B11]/60">
              / {item.unitLabel}
            </span>
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#00AA6C] group-hover:translate-x-0.5 transition-transform">
            Details
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
};

interface AccommodationShowcaseCardProps {
  property: Listing;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
  onSelect: (listing: Listing) => void;
  className?: string;
}

const AccommodationShowcaseCard: React.FC<AccommodationShowcaseCardProps> = ({
  property,
  isFavourite,
  onToggleFavourite,
  onSelect,
  className = '',
}) => {
  const [imageError, setImageError] = React.useState(false);
  const benefits = property.benefits ?? [];

  return (
    <article
      className={`group bg-white rounded-2xl border border-black/[0.08] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-black/15 ${className}`}
    >
      <div className="relative">
        <button
          type="button"
          onClick={() => onSelect(property)}
          aria-label={`View prices and details for ${property.title}`}
          className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C]"
        >
          <div className="relative w-full overflow-hidden bg-[#E9EFEA] aspect-[4/3]">
            {property.imageUrl && !imageError ? (
              <img
                src={property.imageUrl}
                alt={`${property.title} in ${property.city}, Zambia`}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#F2F5F3] via-[#E9EFEA] to-[#DFE9E2] p-5 text-center">
                <div className="w-11 h-11 rounded-full bg-white/90 border border-black/[0.07] flex items-center justify-center shadow-2xs">
                  <BedDouble className="w-5 h-5 text-[#00AA6C]" />
                </div>
                <span className="mt-2.5 text-xs font-display font-bold text-[#002B11] line-clamp-1">
                  {property.title}
                </span>
                <span className="mt-0.5 text-[11px] font-medium text-[#002B11]/65">
                  {property.city}, Zambia
                </span>
                <span className="mt-1.5 text-[10px] font-semibold text-[#00AA6C]">
                  ZambiaWay Verified Stay
                </span>
              </div>
            )}
          </div>
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavourite(property.id);
          }}
          aria-pressed={isFavourite}
          aria-label={
            isFavourite
              ? `Remove ${property.title} from favourites`
              : `Save ${property.title} to favourites`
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
      </div>

      <div
        onClick={() => onSelect(property)}
        className="p-4 flex-1 flex flex-col justify-between gap-3 cursor-pointer"
      >
        <div className="space-y-1.5">
          {/* Best-value rank + Official star classification + City */}
          <div className="flex items-center flex-wrap gap-x-1.5 gap-y-0.5 text-[11px] font-semibold text-[#002B11]/65">
            {typeof property.bestValueRank === 'number' && (
              <>
                <span className="text-[#00AA6C] font-bold tabular-nums">
                  #{property.bestValueRank} Best Value
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            {typeof property.officialStarRating === 'number' && (
              <>
                <span className="inline-flex items-center gap-0.5 text-[#002B11] tabular-nums">
                  <Star className="w-3 h-3 text-amber-500 fill-amber-500 shrink-0" />
                  {property.officialStarRating}-Star
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span>{property.city}</span>
          </div>

          <h3 className="text-[15px] font-display font-bold text-[#002B11] leading-snug line-clamp-2 group-hover:text-[#00AA6C] transition-colors">
            {property.title}
          </h3>

          <BubbleRating
            rating={property.rating}
            reviewCount={property.reviewCount}
            size="sm"
          />

          {benefits.length > 0 && (
            <ul className="pt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] text-[#002B11]/75">
              {benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="inline-flex items-center gap-1 leading-tight"
                >
                  <Check className="w-3 h-3 text-[#00AA6C] shrink-0" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="pt-2.5 border-t border-black/[0.06] flex items-center justify-between gap-2 text-xs">
          <span className="font-semibold text-[#002B11] tabular-nums">
            From ${property.basePrice}{' '}
            <span className="font-normal text-[#002B11]/60">/ night</span>
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#00AA6C] group-hover:translate-x-0.5 transition-transform">
            View prices
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
};

interface RestaurantShowcaseCardProps {
  restaurant: RestaurantEntry;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
  onSelect: (restaurant: RestaurantEntry) => void;
  className?: string;
}

const RestaurantShowcaseCard: React.FC<RestaurantShowcaseCardProps> = ({
  restaurant,
  isFavourite,
  onToggleFavourite,
  onSelect,
  className = '',
}) => {
  const [imageError, setImageError] = React.useState(false);
  const openStatus = getRestaurantOpenStatus(restaurant);

  return (
    <article
      className={`group bg-white rounded-2xl border border-black/[0.08] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-black/15 ${className}`}
    >
      <div className="relative">
        <button
          type="button"
          onClick={() => onSelect(restaurant)}
          aria-label={`View details for ${restaurant.name}`}
          className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C]"
        >
          <div className="relative w-full overflow-hidden bg-[#E9EFEA] aspect-[4/3]">
            {restaurant.images[0] && !imageError ? (
              <img
                src={restaurant.images[0]}
                alt={`${restaurant.name} in ${restaurant.city}, Zambia`}
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-[#E9EFEA] p-5 text-center">
                <Utensils className="w-6 h-6 text-[#00AA6C]" />
                <span className="mt-2 text-xs font-display font-bold text-[#002B11] line-clamp-1">
                  {restaurant.name}
                </span>
              </div>
            )}
          </div>
        </button>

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
      </div>

      <div
        onClick={() => onSelect(restaurant)}
        className="p-4 flex-1 flex flex-col justify-between gap-3 cursor-pointer"
      >
        <div className="space-y-1.5">
          <div className="flex items-center flex-wrap gap-x-1.5 gap-y-0.5 text-[11px] font-semibold text-[#002B11]/65">
            <span>{restaurant.city}</span>
            {restaurant.priceCategory && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-bold text-[#002B11]">
                  {restaurant.priceCategory}
                </span>
              </>
            )}
            <span aria-hidden="true">·</span>
            <span
              className={
                openStatus.isOpen ? 'text-[#00AA6C] font-bold' : 'text-[#002B11]/60'
              }
            >
              {openStatus.label}
            </span>
          </div>

          <h3 className="text-[15px] font-display font-bold text-[#002B11] leading-snug line-clamp-2 group-hover:text-[#00AA6C] transition-colors">
            {restaurant.name}
          </h3>

          {restaurant.rating !== null && (
            <BubbleRating
              rating={restaurant.rating}
              reviewCount={restaurant.reviewCount ?? undefined}
              size="sm"
            />
          )}

          <p className="text-xs font-medium text-[#002B11]/75 line-clamp-1">
            {restaurant.cuisineLabel}
          </p>

          <p className="text-xs text-[#002B11]/65 leading-relaxed line-clamp-2">
            {restaurant.shortDescription}
          </p>
        </div>

        <div className="pt-2.5 border-t border-black/[0.06] flex items-center justify-between gap-2 text-xs">
          <span className="inline-flex items-center gap-1 text-[#002B11]/65 truncate">
            <Clock className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
            <span className="truncate">{restaurant.neighborhood}</span>
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-[#00AA6C] group-hover:translate-x-0.5 transition-transform shrink-0">
            Details
            <ArrowRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>
    </article>
  );
};

interface HomepageTransportProvider {
  id: string;
  name: string;
  categoryLabel: string;
  location: string;
  imageUrl: string;
  description: string;
  rating?: number;
  reviewCount?: number;
  basePrice?: number;
  priceUnitLabel?: string;
  listing: Listing;
}

const buildTransportShowcaseList = (): HomepageTransportProvider[] => {
  const lviRecord = TRANSPORT_SERVICES_LISTINGS.find(
    (item) => item.id === 'trf-lvi-executive-4x4'
  );
  const voyagersRecord = TRANSPORT_SERVICES_LISTINGS.find(
    (item) => item.id === 'trf-lusaka-4x4-car-hire'
  );
  const europcarAttraction = LOADED_ATTRACTIONS.find(
    (item) => item.id === 'top-184-europcar-zambia-by-voyagers'
  );
  const batokaAttraction = LOADED_ATTRACTIONS.find(
    (item) => item.id === 'top-120-batoka-sky-helicopters-and-microlights'
  );
  const unitedAirAttraction = LOADED_ATTRACTIONS.find(
    (item) => item.id === 'top-220-united-air-charter'
  );
  const cherishAttraction = LOADED_ATTRACTIONS.find(
    (item) => item.id === 'top-160-cherish-travel-and-tours'
  );

  const lviImage = '/src/assets/images/transfer_safari_4x4_1795960068355.jpg';
  const voyagersImage =
    '/src/assets/images/voyagers_4x4_hilux_lusaka_1796664433693.jpg';
  const europcarImage =
    '/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg';
  const batokaImage =
    '/src/assets/images/batoka_sky_helicopter_falls_1796149132621.jpg';
  const proflightImage =
    '/src/assets/images/proflight_domestic_aircraft_lusaka_1796664433522.jpg';
  const shambaImage =
    '/src/assets/images/shamba_chauffeured_suv_lusaka_1796664434668.jpg';
  const macfarlanesImage =
    '/src/assets/images/macfarlanes_safari_prado_zambia_1796664435667.jpg';
  const unitedAirImage =
    '/src/assets/images/victoria_falls_scenic_aircraft_1796160415167.jpg';
  const cherishImage =
    '/src/assets/images/cherish_intercity_shuttle_zambia_1796664435662.jpg';
  const ulendoImage =
    '/src/assets/images/ulendo_urban_taxi_lusaka_1796664436510.jpg';

  return [
    {
      id: lviRecord?.id || 'trf-lvi-executive-4x4',
      name: 'LVI Airport Transfers',
      categoryLabel: 'Airport Transfers',
      location: 'Livingstone, Zambia',
      imageUrl: lviImage,
      description:
        'Private meet-and-greet SUV transfers connecting Harry Mwanga Nkumbula International Airport (LVI) with Livingstone hotels and Zambezi lodges.',
      rating: lviRecord?.rating,
      reviewCount: lviRecord?.reviewCount,
      basePrice: lviRecord?.basePrice,
      priceUnitLabel: lviRecord?.priceUnitLabel || 'vehicle',
      listing: lviRecord
        ? {
            ...lviRecord,
            title: 'LVI Airport Transfers',
            imageUrl: lviImage,
          }
        : {
            id: 'trf-lvi-executive-4x4',
            category: 'transport',
            subcategory: 'Airport Transfers',
            city: 'Livingstone',
            neighborhood: 'Harry Mwanga Nkumbula Intl (LVI)',
            title: 'LVI Airport Transfers',
            subtitle: 'Private meet-and-greet SUV transfer',
            description:
              'Private meet-and-greet SUV transfers connecting Harry Mwanga Nkumbula International Airport (LVI) with Livingstone hotels and Zambezi lodges.',
            rating: 4.9,
            reviewCount: 642,
            basePrice: 45,
            priceUnitLabel: 'vehicle',
            imageUrl: lviImage,
            tags: ['top-rated', 'free-cancellation'],
            freeCancellation: true,
            highlights: ['Real-time flight tracking', 'Direct hotel & lodge drop-off'],
            inclusions: ['Private vehicle & licensed chauffeur'],
            reviews: [],
          },
    },
    {
      id: voyagersRecord?.id || 'trf-lusaka-4x4-car-hire',
      name: 'Voyagers Rentals Limited – Voyager Car Hire',
      categoryLabel: '4x4 Car Hire',
      location: 'Lusaka, Zambia',
      imageUrl: voyagersImage,
      description:
        'Self-drive and chauffeur-supported Toyota Hilux and Land Cruiser Prado 4x4 rentals with unlimited mileage across Zambia.',
      rating: voyagersRecord?.rating,
      reviewCount: voyagersRecord?.reviewCount,
      basePrice: voyagersRecord?.basePrice,
      priceUnitLabel: voyagersRecord?.priceUnitLabel || 'day',
      listing: voyagersRecord
        ? {
            ...voyagersRecord,
            title: 'Voyagers Rentals Limited – Voyager Car Hire',
            imageUrl: voyagersImage,
          }
        : {
            id: 'trf-lusaka-4x4-car-hire',
            category: 'transport',
            subcategory: '4x4 Car Hire',
            city: 'Lusaka',
            neighborhood: 'Lusaka & Airport Depot (LUN)',
            title: 'Voyagers Rentals Limited – Voyager Car Hire',
            subtitle: 'Unlimited-km safari-ready 4x4 car hire',
            description:
              'Self-drive and chauffeur-supported Toyota Hilux and Land Cruiser Prado 4x4 rentals with unlimited mileage across Zambia.',
            rating: 4.8,
            reviewCount: 319,
            basePrice: 115,
            priceUnitLabel: 'day',
            isCarHire: true,
            imageUrl: voyagersImage,
            tags: ['top-rated', 'free-cancellation'],
            freeCancellation: true,
            highlights: ['Unlimited mileage across Zambia', '24/7 roadside assistance'],
            inclusions: ['Comprehensive insurance cover'],
            reviews: [],
          },
    },
    {
      id: europcarAttraction?.id || 'top-184-europcar-zambia-by-voyagers',
      name: 'Europcar Zambia',
      categoryLabel: 'Car Rental',
      location: 'Major Cities and Airports, Zambia',
      imageUrl: europcarImage,
      description:
        'Vehicle rental service offering passenger cars and 4x4 fleets across Zambia’s major cities and international airport terminals.',
      rating: europcarAttraction?.rating,
      reviewCount: europcarAttraction?.reviewCount,
      listing: {
        id: europcarAttraction?.id || 'top-184-europcar-zambia-by-voyagers',
        category: 'transport',
        subcategory: 'Car Rental',
        city: 'Lusaka',
        neighborhood: 'Major Cities & Airport Desks',
        title: 'Europcar Zambia',
        subtitle: europcarAttraction?.categoryLabel || 'Car & 4x4 Rental Fleet',
        description:
          europcarAttraction?.shortDescription ||
          'A vehicle rental service offering cars and 4x4 vehicles for visitors exploring Zambia.',
        rating: europcarAttraction?.rating ?? 0,
        reviewCount: europcarAttraction?.reviewCount ?? 0,
        basePrice: 0,
        priceUnitLabel: 'day',
        isCarHire: true,
        imageUrl: europcarImage,
        routeSummary: 'Major Cities and Airports, Zambia',
        verificationNote: europcarAttraction?.verificationNote,
        tags: [],
        freeCancellation: false,
        highlights: [
          'City and airport collection and return desks',
          'Passenger cars and 4x4 vehicles for Zambia travel',
        ],
        inclusions: ['Vehicle briefing and rental inspection at pickup'],
        reviews: [],
      },
    },
    {
      id: batokaAttraction?.id || 'top-120-batoka-sky-helicopters-and-microlights',
      name: 'Batoka Sky Adventures Limited',
      categoryLabel: 'Air Charter',
      location: 'Livingstone, Zambia',
      imageUrl: batokaImage,
      description:
        'Aerial operator offering scenic helicopter and microlight flights over Victoria Falls and Mosi-oa-Tunya National Park.',
      rating: batokaAttraction?.rating,
      reviewCount: batokaAttraction?.reviewCount,
      listing: {
        id: batokaAttraction?.id || 'top-120-batoka-sky-helicopters-and-microlights',
        category: 'transport',
        subcategory: 'Air Charter',
        city: 'Livingstone',
        neighborhood: 'Victoria Falls / Mosi-oa-Tunya National Park',
        title: 'Batoka Sky Adventures Limited',
        subtitle: 'Scenic helicopter & microlight aviation over Victoria Falls',
        description:
          batokaAttraction?.shortDescription ||
          'An aerial adventure operator offering helicopter and microlight flights over Victoria Falls and Mosi-oa-Tunya National Park.',
        rating: batokaAttraction?.rating ?? 0,
        reviewCount: batokaAttraction?.reviewCount ?? 0,
        basePrice: 0,
        priceUnitLabel: 'flight',
        imageUrl: batokaImage,
        routeSummary: 'Victoria Falls & Mosi-oa-Tunya National Park flights',
        tags: ['top-rated'],
        freeCancellation: false,
        highlights: [
          '15-minute and 22-minute scenic flight routes',
          'Panoramic views of Victoria Falls & Batoka Gorge',
        ],
        inclusions: ['Pre-flight safety briefing with licensed pilot'],
        reviews: [],
      },
    },
    {
      id: 'trf-proflight-zambia',
      name: 'Proflight Zambia',
      categoryLabel: 'Domestic Flights',
      location: 'Lusaka, Zambia',
      imageUrl: proflightImage,
      description:
        'Scheduled domestic air service linking Lusaka (LUN) with Livingstone, Mfuwe, Ndola, Solwezi and regional Zambian airfields.',
      listing: {
        id: 'trf-proflight-zambia',
        category: 'transport',
        subcategory: 'Domestic Flights',
        city: 'Lusaka',
        neighborhood: 'Kenneth Kaunda Intl (LUN) Hub',
        title: 'Proflight Zambia',
        subtitle: 'Scheduled domestic passenger flights across Zambia',
        description:
          'Scheduled domestic flights connecting Kenneth Kaunda International Airport in Lusaka with Livingstone, Mfuwe (South Luangwa), Ndola, Solwezi and key regional hubs.',
        rating: 0,
        reviewCount: 0,
        basePrice: 0,
        priceUnitLabel: 'sector',
        imageUrl: proflightImage,
        routeSummary: 'Lusaka (LUN) ↔ Livingstone, Mfuwe, Ndola & Solwezi',
        tags: [],
        freeCancellation: false,
        highlights: [
          'Direct scheduled flights between Lusaka and Livingstone',
          'Safari air connections to Mfuwe for South Luangwa',
          'Copperbelt business links to Ndola and Solwezi',
        ],
        inclusions: ['Cabin baggage and scheduled check-in services'],
        reviews: [],
      },
    },
    {
      id: 'trf-shamba-travel-and-tours',
      name: 'Shamba Travel and Tours',
      categoryLabel: 'Airport Transfers and Car Hire',
      location: 'Lusaka / Nationwide',
      imageUrl: shambaImage,
      description:
        'Chauffeured airport transfers, executive ground transport and car hire services operating from Lusaka across Zambia.',
      listing: {
        id: 'trf-shamba-travel-and-tours',
        category: 'transport',
        subcategory: 'Airport Transfers and Car Hire',
        city: 'Lusaka',
        neighborhood: 'Lusaka / Nationwide',
        title: 'Shamba Travel and Tours',
        subtitle: 'Chauffeured transfers & nationwide ground transport',
        description:
          'Dedicated airport meet-and-greet pickups, chauffeured executive vehicles and tailored car hire services serving Lusaka and destinations nationwide.',
        rating: 0,
        reviewCount: 0,
        basePrice: 0,
        priceUnitLabel: 'transfer',
        imageUrl: shambaImage,
        routeSummary: 'Lusaka Airport (LUN), CBD & Nationwide corridors',
        tags: [],
        freeCancellation: false,
        highlights: [
          'Professional chauffeured airport and hotel pickups',
          'Flexible nationwide corporate and leisure vehicle hire',
        ],
        inclusions: ['Licensed driver and route coordination'],
        reviews: [],
      },
    },
    {
      id: 'trf-macfarlanes-car-hire',
      name: 'MacFarlanes',
      categoryLabel: 'Car Hire',
      location: 'Zambia',
      imageUrl: macfarlanesImage,
      description:
        'Reliable 4x4 vehicle hire built for regional road travel, national park approaches and extended self-drive trips across Zambia.',
      listing: {
        id: 'trf-macfarlanes-car-hire',
        category: 'transport',
        subcategory: 'Car Hire',
        city: 'Lusaka',
        neighborhood: 'Zambia Nationwide',
        title: 'MacFarlanes',
        subtitle: 'All-terrain 4x4 car hire for Zambian travel',
        description:
          'Dependable 4x4 vehicle rentals tailored for travellers navigating Lusaka, highway corridors and upcountry safari routes across Zambia.',
        rating: 0,
        reviewCount: 0,
        basePrice: 0,
        priceUnitLabel: 'day',
        isCarHire: true,
        imageUrl: macfarlanesImage,
        routeSummary: 'Nationwide 4x4 car hire across Zambia',
        tags: [],
        freeCancellation: false,
        highlights: [
          'High-clearance 4x4 vehicles suited to Zambian roads',
          'Practical option for multi-stop itineraries and park transfers',
        ],
        inclusions: ['Pre-departure mechanical inspection'],
        reviews: [],
      },
    },
    {
      id: unitedAirAttraction?.id || 'top-220-united-air-charter',
      name: 'United Air Charter',
      categoryLabel: 'Air Charter',
      location: 'Livingstone, Zambia',
      imageUrl: unitedAirImage,
      description:
        'Private charter and scenic aircraft flights offering sweeping aerial views over Victoria Falls, the Zambezi River and Mosi-oa-Tunya.',
      rating: unitedAirAttraction?.rating,
      reviewCount: unitedAirAttraction?.reviewCount,
      listing: {
        id: unitedAirAttraction?.id || 'top-220-united-air-charter',
        category: 'transport',
        subcategory: 'Air Charter',
        city: 'Livingstone',
        neighborhood: 'Victoria Falls / Mosi-oa-Tunya',
        title: 'United Air Charter',
        subtitle: 'Scenic flights & private air charter',
        description:
          'Offers scenic flights and air charter connections over Victoria Falls, providing panoramic views of Mosi-oa-Tunya and the Zambezi River.',
        rating: unitedAirAttraction?.rating ?? 0,
        reviewCount: unitedAirAttraction?.reviewCount ?? 0,
        basePrice: 0,
        priceUnitLabel: 'flight',
        imageUrl: unitedAirImage,
        routeSummary: 'Livingstone & Victoria Falls / Mosi-oa-Tunya airspace',
        tags: [],
        freeCancellation: false,
        highlights: [
          'Scenic fixed-wing aerial tours over Victoria Falls',
          'Charter departures from the Livingstone area',
        ],
        inclusions: ['Pilot briefing and aerial sightseeing routing'],
        reviews: [],
      },
    },
    {
      id: cherishAttraction?.id || 'top-160-cherish-travel-and-tours',
      name: 'Cherish Travel and Tours',
      categoryLabel: 'Intercity Transfers',
      location: 'Livingstone / Lusaka',
      imageUrl: cherishImage,
      description:
        'Intercity shuttles, private road transfers and custom excursion transport linking Livingstone, Lusaka and neighbouring destinations.',
      rating: cherishAttraction?.rating,
      reviewCount: cherishAttraction?.reviewCount,
      listing: {
        id: cherishAttraction?.id || 'top-160-cherish-travel-and-tours',
        category: 'transport',
        subcategory: 'Intercity Transfers',
        city: 'Livingstone',
        neighborhood: 'Livingstone / Lusaka',
        title: 'Cherish Travel and Tours',
        subtitle: 'Intercity transfers & tailored travel logistics',
        description:
          cherishAttraction?.shortDescription ||
          'A travel and tour operator offering trip planning, transport, safari experiences and customised excursions across Zambia.',
        rating: cherishAttraction?.rating ?? 0,
        reviewCount: cherishAttraction?.reviewCount ?? 0,
        basePrice: 0,
        priceUnitLabel: 'transfer',
        imageUrl: cherishImage,
        routeSummary: 'Livingstone ↔ Lusaka & regional park transfers',
        verificationNote: cherishAttraction?.verificationNote,
        tags: ['top-rated'],
        freeCancellation: false,
        highlights: [
          'Intercity road transfers between Livingstone and Lusaka',
          'Coordinated ground logistics and excursion transport',
        ],
        inclusions: ['Scheduled pickup coordination'],
        reviews: [],
      },
    },
    {
      id: 'trf-ulendo-taxi',
      name: 'Ulendo Taxi',
      categoryLabel: 'Ride-Hailing',
      location: 'Lusaka / Kitwe',
      imageUrl: ulendoImage,
      description:
        'Urban ride-hailing and reliable on-demand taxi pickups serving city districts across Lusaka and Kitwe.',
      listing: {
        id: 'trf-ulendo-taxi',
        category: 'transport',
        subcategory: 'Ride-Hailing',
        city: 'Lusaka',
        neighborhood: 'Lusaka / Kitwe',
        title: 'Ulendo Taxi',
        subtitle: 'City ride-hailing across Lusaka & Kitwe',
        description:
          'Convenient urban ride-hailing and point-to-point city transport connecting hotels, business hubs and shopping centres in Lusaka and Kitwe.',
        rating: 0,
        reviewCount: 0,
        basePrice: 0,
        priceUnitLabel: 'ride',
        imageUrl: ulendoImage,
        routeSummary: 'Lusaka & Kitwe urban ride-hailing zones',
        tags: [],
        freeCancellation: false,
        highlights: [
          'Point-to-point city rides in Lusaka and Kitwe',
          'Practical daily mobility between hotels, offices and malls',
        ],
        inclusions: ['Urban point-to-point passenger transport'],
        reviews: [],
      },
    },
  ];
};

interface TransportShowcaseCardProps {
  provider: HomepageTransportProvider;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
  onSelect: (listing: Listing) => void;
  className?: string;
}

const TransportShowcaseCard: React.FC<TransportShowcaseCardProps> = ({
  provider,
  isFavourite,
  onToggleFavourite,
  onSelect,
  className = '',
}) => {
  const hasVerifiedRating =
    typeof provider.rating === 'number' &&
    provider.rating > 0 &&
    typeof provider.reviewCount === 'number' &&
    provider.reviewCount > 0;
  const hasVerifiedPrice =
    typeof provider.basePrice === 'number' && provider.basePrice > 0;

  return (
    <article
      className={`group bg-white rounded-2xl border border-black/[0.08] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md hover:border-black/15 ${className}`}
    >
      <div className="relative">
        <button
          type="button"
          onClick={() => onSelect(provider.listing)}
          aria-label={`View details for ${provider.name}`}
          className="block w-full text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C]"
        >
          <div className="relative w-full overflow-hidden bg-[#E9EFEA] aspect-[16/10]">
            <img
              src={provider.imageUrl}
              alt={`${provider.name} — ${provider.categoryLabel} in ${provider.location}`}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavourite(provider.id);
          }}
          aria-pressed={isFavourite}
          aria-label={
            isFavourite
              ? `Remove ${provider.name} from favourites`
              : `Save ${provider.name} to favourites`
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
      </div>

      <div
        onClick={() => onSelect(provider.listing)}
        className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-3.5 cursor-pointer"
      >
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#00AA6C]">
            {provider.categoryLabel}
          </div>

          <h3 className="text-[15px] sm:text-base font-display font-bold text-[#002B11] leading-snug line-clamp-2 group-hover:text-[#00AA6C] transition-colors">
            {provider.name}
          </h3>

          <div className="flex items-center gap-1.5 text-xs font-medium text-[#002B11]/68 pt-0.5">
            <MapPin className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
            <span className="truncate">{provider.location}</span>
          </div>

          {hasVerifiedRating && (
            <div className="flex items-center gap-1.5 pt-0.5">
              <BubbleRating rating={provider.rating!} />
              <span className="font-mono text-xs font-bold text-[#002B11] tabular-nums">
                {provider.rating!.toFixed(1)}
              </span>
              <span className="text-xs text-[#002B11]/55 tabular-nums">
                ({provider.reviewCount!.toLocaleString()})
              </span>
            </div>
          )}

          <p className="text-xs text-[#002B11]/72 leading-relaxed line-clamp-2 pt-0.5">
            {provider.description}
          </p>
        </div>

        <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between gap-2">
          {hasVerifiedPrice ? (
            <div className="min-w-0">
              <span className="text-[11px] text-[#002B11]/60">From </span>
              <span className="font-mono text-sm sm:text-base font-extrabold text-[#002B11] tabular-nums">
                ${provider.basePrice}
              </span>
              <span className="text-[11px] text-[#002B11]/60">
                {' '}/ {provider.priceUnitLabel || 'trip'}
              </span>
            </div>
          ) : (
            <span aria-hidden="true" />
          )}
          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#00AA6C] group-hover:underline shrink-0 whitespace-nowrap ml-auto">
            View Details
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </span>
        </div>
      </div>
    </article>
  );
};

interface HorizontalCarouselProps {
  title: string;
  subtitle: string;
  items: DiscoveryItem[];
  seeAllSection: SeeAllSectionType;
  favouriteIds: Set<string>;
  onToggleFavourite: (id: string) => void;
  onSelectItem: (item: DiscoveryItem) => void;
  onOpenSeeAll: (section: SeeAllSectionType) => void;
  illustrativeNote?: string;
}

const HorizontalCollectionRow: React.FC<HorizontalCarouselProps> = ({
  title,
  subtitle,
  items,
  seeAllSection,
  favouriteIds,
  onToggleFavourite,
  onSelectItem,
  onOpenSeeAll,
  illustrativeNote,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const handleScroll = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(300, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div>
          <h3 className="text-xl sm:text-2xl font-display font-extrabold text-[#002B11] tracking-tight">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-[#002B11]/65 mt-0.5">
            {subtitle}
          </p>
          {illustrativeNote && (
            <p className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-[#002B11]/55">
              <Info className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
              <span>{illustrativeNote}</span>
            </p>
          )}
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto shrink-0">
          <button
            type="button"
            onClick={() => handleScroll('left')}
            aria-label={`Scroll ${title} left`}
            className="w-9 h-9 rounded-full border border-black/15 bg-white hover:border-[#002B11] hover:bg-[#F2F2F2] flex items-center justify-center text-[#002B11] transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => handleScroll('right')}
            aria-label={`Scroll ${title} right`}
            className="w-9 h-9 rounded-full border border-black/15 bg-white hover:border-[#002B11] hover:bg-[#F2F2F2] flex items-center justify-center text-[#002B11] transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onOpenSeeAll(seeAllSection)}
            className="ml-1 text-xs sm:text-sm font-bold text-[#002B11] hover:text-[#00AA6C] underline underline-offset-4 cursor-pointer whitespace-nowrap"
          >
            See all
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
      >
        {items.map((item) => (
          <DiscoveryItemCard
            key={item.id}
            item={item}
            isFavourite={favouriteIds.has(item.id)}
            onToggleFavourite={onToggleFavourite}
            onSelect={onSelectItem}
            className="w-[265px] sm:w-[290px] shrink-0 snap-start"
          />
        ))}
      </div>
    </div>
  );
};

export const DiscoverySections: React.FC<DiscoverySectionsProps> = ({
  activeEssential,
  onSelectEssential,
  favouriteIds,
  onToggleFavourite,
  onSelectDiscoveryItem,
  onOpenSeeAll,
  onSelectForum,
  onSelectDestination,
  onExploreSponsored,
  onBrowseAllDirectory,
  onOpenTopThingsToDo,
  onOpenAccommodationPage,
  onSelectAccommodationListing,
  onOpenRestaurantsPage,
  onSelectRestaurant,
  onOpenTransportPage,
  onOpenTripPlanner,
  onOpenBookingsDashboard,
  activeCategory,
  onSelectCategory,
}) => {
  const [openFaqIds, setOpenFaqIds] = React.useState<Set<string>>(
    () => new Set(['faq-lusaka-transport'])
  );
  const staysScrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollStaysLeft, setCanScrollStaysLeft] = React.useState(false);
  const [canScrollStaysRight, setCanScrollStaysRight] = React.useState(true);

  const restaurantsScrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollRestaurantsLeft, setCanScrollRestaurantsLeft] =
    React.useState(false);
  const [canScrollRestaurantsRight, setCanScrollRestaurantsRight] =
    React.useState(true);

  const thingsToDoScrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollThingsLeft, setCanScrollThingsLeft] = React.useState(false);
  const [canScrollThingsRight, setCanScrollThingsRight] = React.useState(true);

  const transportScrollRef = useRef<HTMLDivElement | null>(null);
  const [canScrollTransportLeft, setCanScrollTransportLeft] =
    React.useState(false);
  const [canScrollTransportRight, setCanScrollTransportRight] =
    React.useState(true);

  const updateStaysScrollButtons = React.useCallback(() => {
    const el = staysScrollRef.current;
    if (!el) return;
    setCanScrollStaysLeft(el.scrollLeft > 4);
    setCanScrollStaysRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  const updateRestaurantsScrollButtons = React.useCallback(() => {
    const el = restaurantsScrollRef.current;
    if (!el) return;
    setCanScrollRestaurantsLeft(el.scrollLeft > 4);
    setCanScrollRestaurantsRight(
      el.scrollLeft + el.clientWidth < el.scrollWidth - 4
    );
  }, []);

  const updateThingsScrollButtons = React.useCallback(() => {
    const el = thingsToDoScrollRef.current;
    if (!el) return;
    setCanScrollThingsLeft(el.scrollLeft > 4);
    setCanScrollThingsRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  const updateTransportScrollButtons = React.useCallback(() => {
    const el = transportScrollRef.current;
    if (!el) return;
    setCanScrollTransportLeft(el.scrollLeft > 4);
    setCanScrollTransportRight(
      el.scrollLeft + el.clientWidth < el.scrollWidth - 4
    );
  }, []);

  React.useEffect(() => {
    updateStaysScrollButtons();
    updateRestaurantsScrollButtons();
    updateThingsScrollButtons();
    updateTransportScrollButtons();
    const handleResize = () => {
      updateStaysScrollButtons();
      updateRestaurantsScrollButtons();
      updateThingsScrollButtons();
      updateTransportScrollButtons();
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [
    updateStaysScrollButtons,
    updateRestaurantsScrollButtons,
    updateThingsScrollButtons,
    updateTransportScrollButtons,
  ]);

  const scrollStays = (direction: 'left' | 'right') => {
    const el = staysScrollRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const scrollRestaurants = (direction: 'left' | 'right') => {
    const el = restaurantsScrollRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const scrollThingsToDo = (direction: 'left' | 'right') => {
    const el = thingsToDoScrollRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const scrollTransport = (direction: 'left' | 'right') => {
    const el = transportScrollRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({
      left: direction === 'left' ? -step : step,
      behavior: 'smooth',
    });
  };

  const featuredTransportProviders = useMemo(
    () => buildTransportShowcaseList(),
    []
  );

  // Filter or highlight Things to Do attractions when an activity category is selected
  const displayedAttractions = useMemo(() => {
    if (
      !activeCategory ||
      activeCategory === 'all' ||
      activeCategory === 'accommodation' ||
      activeCategory === 'restaurants' ||
      activeCategory === 'transport'
    ) {
      return THINGS_TO_DO_ATTRACTIONS;
    }
    const filtered = THINGS_TO_DO_ATTRACTIONS.filter((a) => {
      if (activeCategory === 'wildlife') {
        return (
          a.bookingCategory === 'wildlife' ||
          a.category.toLowerCase().includes('park') ||
          a.title.toLowerCase().includes('park')
        );
      }
      if (activeCategory === 'adventure') {
        return (
          a.bookingCategory === 'adventure' ||
          a.id === 'ttd-devils-pool' ||
          a.id === 'ttd-gorge-swing'
        );
      }
      if (activeCategory === 'culture') {
        return (
          a.bookingCategory === 'culture' ||
          a.id === 'ttd-mukuni-village' ||
          a.id === 'ttd-shiwa-ngandu' ||
          a.id === 'ttd-cathedral-holy-cross' ||
          a.id === 'ttd-dag-hammarskjold'
        );
      }
      if (activeCategory === 'tours-safaris') {
        return (
          a.bookingCategory === 'wildlife' ||
          a.id === 'ttd-devils-pool' ||
          a.id === 'ttd-south-luangwa' ||
          a.id === 'ttd-mosi-oa-tunya' ||
          a.id === 'ttd-liuwa-plain'
        );
      }
      if (activeCategory === 'events') {
        return (
          a.id === 'ttd-cathedral-holy-cross' ||
          a.id === 'ttd-mukuni-village' ||
          a.id === 'ttd-dag-hammarskjold'
        );
      }
      if (activeCategory === 'wellness') {
        return (
          a.id === 'ttd-shiwa-ngandu' ||
          a.id === 'ttd-lake-bangweulu' ||
          a.id === 'ttd-south-luangwa'
        );
      }
      return true;
    });
    return filtered.length > 0 ? filtered : THINGS_TO_DO_ATTRACTIONS;
  }, [activeCategory]);

  // Deduplicated pool across all curated collections for Essentials filtering
  const allCuratedItems = useMemo(() => {
    const map = new Map<string, DiscoveryItem>();
    [
      ...THINGS_TO_DO_ATTRACTIONS,
      ...HIGH_OCTANE_COLLECTION,
      ...RESORTS_COLLECTION,
      ...GREAT_OUTDOORS_COLLECTION,
    ].forEach((item) => {
      if (!map.has(item.title.toLowerCase())) {
        map.set(item.title.toLowerCase(), item);
      }
    });
    return Array.from(map.values());
  }, []);

  const activeEssentialMeta =
    ESSENTIALS_CATEGORIES.find((c) => c.id === activeEssential) ||
    ESSENTIALS_CATEGORIES[0];

  const essentialsMatches = useMemo(() => {
    return allCuratedItems.filter((item) =>
      item.essentialsTags.includes(activeEssential)
    );
  }, [allCuratedItems, activeEssential]);

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className="no-print bg-white">
      {/* SECTION 2: ESSENTIALS */}
      <section
        aria-labelledby="essentials-heading"
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 lg:pt-10 pb-8 lg:pb-10 border-b border-black/[0.06]"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
          <div>
            <h2
              id="essentials-heading"
              className="text-2xl sm:text-3xl font-display font-extrabold text-[#002B11] tracking-tight"
            >
              Essentials
            </h2>
            <p className="text-sm text-[#002B11]/70 mt-1">
              Discover the best of Zambia, from unforgettable adventures to hidden cultural treasures.
            </p>
          </div>
        </div>

        {/* Horizontally scrollable 7 Essentials category buttons */}
        <div
          role="tablist"
          aria-label="Zambia Essentials categories"
          className="flex items-center gap-2.5 overflow-x-auto no-scrollbar pb-2"
        >
          {ESSENTIALS_CATEGORIES.map((cat) => {
            const isActive = cat.id === activeEssential;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onSelectEssential(cat.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 border transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C] ${
                  isActive
                    ? 'bg-[#002B11] text-white border-[#002B11] shadow-sm'
                    : 'bg-white text-[#002B11] border-black/15 hover:border-[#00AA6C] hover:bg-[#F2F2F2]/70'
                }`}
              >
                <span className={isActive ? 'text-[#34E0A1]' : 'text-[#00AA6C]'}>
                  {ESSENTIAL_ICONS[cat.id]}
                </span>
                <span>{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Essentials Filtered Recommendations */}
        <div className="mt-5">
          <div className="flex items-center justify-between gap-2 mb-3">
            <p className="text-xs font-semibold text-[#002B11]/65">
              <span className="text-[#00AA6C] font-bold">
                {activeEssentialMeta.label}:
              </span>{' '}
              {activeEssentialMeta.description}
            </p>
            <span className="text-xs font-mono text-[#002B11]/55 tabular-nums shrink-0">
              {essentialsMatches.length} picks
            </span>
          </div>

          <div className="flex gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2">
            {essentialsMatches.map((item) => (
              <DiscoveryItemCard
                key={`ess-${item.id}`}
                item={item}
                isFavourite={favouriteIds.has(item.id)}
                onToggleFavourite={onToggleFavourite}
                onSelect={onSelectDiscoveryItem}
                className="w-[255px] sm:w-[275px] shrink-0 snap-start"
              />
            ))}
          </div>
        </div>
      </section>

      {/* THREE-PILLAR PLATFORM GATEWAY (Tablet & Desktop; Mobile bar sits above Hero image) */}
      {(onOpenTripPlanner || onOpenBookingsDashboard) && (
        <section
          aria-label="ZambiaWay Three-Pillar Travel Workflow"
          className="hidden sm:block bg-[#F6F8F7] border-b border-black/[0.06]"
        >
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-6">
            {/* Tablet (compact side-by-side) & Desktop (existing three-card layout) */}
            <div className="grid grid-cols-3 gap-3 lg:gap-4">
              <div className="rounded-2xl bg-white border border-black/[0.08] p-3.5 lg:p-5 flex flex-col justify-between gap-2.5 lg:gap-3">
                <div className="space-y-1">
                  <div className="text-[10px] lg:text-[11px] font-bold uppercase tracking-wider text-[#00AA6C]">
                    01 · Pillar One
                  </div>
                  <h2 className="text-sm md:text-base lg:text-lg font-display font-extrabold text-[#002B11]">
                    DISCOVER ZAMBIA
                  </h2>
                  <p className="text-[11px] lg:text-xs text-[#002B11]/70 leading-relaxed">
                    Browse accommodations, restaurants, transport, safaris, attractions, and destination hubs across Zambia.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    document
                      .getElementById('places-to-stay-heading')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                  }
                  className="inline-flex items-center gap-1.5 text-[11px] lg:text-xs font-bold text-[#002B11] hover:text-[#00AA6C] cursor-pointer self-start"
                >
                  Explore Zambia
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="rounded-2xl bg-white border border-black/[0.08] p-3.5 lg:p-5 flex flex-col justify-between gap-2.5 lg:gap-3">
                <div className="space-y-1">
                  <div className="text-[10px] lg:text-[11px] font-bold uppercase tracking-wider text-[#00AA6C]">
                    02 · Pillar Two
                  </div>
                  <h2 className="text-sm md:text-base lg:text-lg font-display font-extrabold text-[#002B11]">
                    PLAN YOUR TRIP
                  </h2>
                  <p className="text-[11px] lg:text-xs text-[#002B11]/70 leading-relaxed">
                    Organise stays, transport, activities, dining, and custom expenses inside your dedicated Trip Bill workspace.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenTripPlanner}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 lg:px-4 lg:py-2 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white text-[11px] lg:text-xs font-extrabold transition-colors cursor-pointer self-start"
                >
                  Start Planning
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="rounded-2xl bg-white border border-black/[0.08] p-3.5 lg:p-5 flex flex-col justify-between gap-2.5 lg:gap-3">
                <div className="space-y-1">
                  <div className="text-[10px] lg:text-[11px] font-bold uppercase tracking-wider text-[#00AA6C]">
                    03 · Pillar Three
                  </div>
                  <h2 className="text-sm md:text-base lg:text-lg font-display font-extrabold text-[#002B11]">
                    BOOK YOUR TRIP
                  </h2>
                  <p className="text-[11px] lg:text-xs text-[#002B11]/70 leading-relaxed">
                    Submit your Trip Bill for coordinated supplier availability checks, itemized quotations, and payment tracking.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenBookingsDashboard}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 lg:px-4 lg:py-2 rounded-full bg-[#002B11] hover:bg-[#003D18] text-white text-[11px] lg:text-xs font-extrabold transition-colors cursor-pointer self-start"
                >
                  Book Your Trip
                  <ArrowRight className="w-3.5 h-3.5 text-[#34E0A1]" />
                </button>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* SECTION 3: PLACES TO STAY IN ZAMBIA (15 Properties Horizontal Carousel) */}
      <section
        id="places-to-stay-section"
        aria-labelledby="places-to-stay-heading"
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 border-b border-black/[0.06] scroll-mt-6"
      >
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <h2
              id="places-to-stay-heading"
              className="text-2xl sm:text-3xl font-display font-extrabold text-[#002B11] tracking-tight"
            >
              Places to Stay in Zambia
            </h2>
            <p className="text-sm text-[#002B11]/65 mt-1 max-w-3xl">
              Discover hotels, lodges, resorts and unique places to stay across Zambia, from comfortable city accommodation to memorable safari escapes.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollStays('left')}
              disabled={!canScrollStaysLeft}
              aria-label="Scroll Places to Stay in Zambia left"
              className="hidden sm:inline-flex w-9 h-9 rounded-full border border-black/15 bg-white hover:border-[#002B11] hover:bg-[#F2F2F2] disabled:opacity-35 disabled:hover:border-black/15 disabled:hover:bg-white disabled:cursor-default items-center justify-center text-[#002B11] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollStays('right')}
              disabled={!canScrollStaysRight}
              aria-label="Scroll Places to Stay in Zambia right"
              className="hidden sm:inline-flex w-9 h-9 rounded-full border border-black/15 bg-white hover:border-[#002B11] hover:bg-[#F2F2F2] disabled:opacity-35 disabled:hover:border-black/15 disabled:hover:bg-white disabled:cursor-default items-center justify-center text-[#002B11] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenAccommodationPage}
              className="sm:ml-1 text-xs sm:text-sm font-bold text-[#002B11] hover:text-[#00AA6C] underline underline-offset-4 cursor-pointer shrink-0 whitespace-nowrap"
            >
              See all
            </button>
          </div>
        </div>

        <div
          ref={staysScrollRef}
          onScroll={updateStaysScrollButtons}
          aria-label="Places to Stay in Zambia carousel"
          className="flex flex-nowrap gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
        >
          {PLACES_TO_STAY_LISTINGS.map((property) => (
            <AccommodationShowcaseCard
              key={property.id}
              property={property}
              isFavourite={favouriteIds.has(property.id)}
              onToggleFavourite={onToggleFavourite}
              onSelect={onSelectAccommodationListing}
              className="w-[255px] sm:w-[275px] shrink-0 snap-start"
            />
          ))}
        </div>
      </section>

      {/* SECTION 4: RESTAURANTS IN ZAMBIA (10 Featured Restaurants Horizontal Carousel) */}
      <section
        id="restaurants-section"
        aria-labelledby="restaurants-heading"
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 border-b border-black/[0.06] scroll-mt-6"
      >
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <h2
              id="restaurants-heading"
              className="text-2xl sm:text-3xl font-display font-extrabold text-[#002B11] tracking-tight"
            >
              Restaurants in Zambia
            </h2>
            <p className="text-sm text-[#002B11]/65 mt-1 max-w-3xl">
              Discover restaurants, cafés, fine dining establishments, local Zambian food spots and unique culinary experiences across Zambia.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollRestaurants('left')}
              disabled={!canScrollRestaurantsLeft}
              aria-label="Scroll Restaurants in Zambia left"
              className="hidden sm:inline-flex w-9 h-9 rounded-full border border-black/15 bg-white hover:border-[#002B11] hover:bg-[#F2F2F2] disabled:opacity-35 disabled:hover:border-black/15 disabled:hover:bg-white disabled:cursor-default items-center justify-center text-[#002B11] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollRestaurants('right')}
              disabled={!canScrollRestaurantsRight}
              aria-label="Scroll Restaurants in Zambia right"
              className="hidden sm:inline-flex w-9 h-9 rounded-full border border-black/15 bg-white hover:border-[#002B11] hover:bg-[#F2F2F2] disabled:opacity-35 disabled:hover:border-black/15 disabled:hover:bg-white disabled:cursor-default items-center justify-center text-[#002B11] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenRestaurantsPage}
              className="sm:ml-1 text-xs sm:text-sm font-bold text-[#002B11] hover:text-[#00AA6C] underline underline-offset-4 cursor-pointer shrink-0 whitespace-nowrap"
            >
              See all
            </button>
          </div>
        </div>

        <div
          ref={restaurantsScrollRef}
          onScroll={updateRestaurantsScrollButtons}
          aria-label="Restaurants in Zambia carousel"
          className="flex flex-nowrap gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
        >
          {FEATURED_RESTAURANTS.map((restaurant) => (
            <RestaurantShowcaseCard
              key={restaurant.id}
              restaurant={restaurant}
              isFavourite={favouriteIds.has(restaurant.id)}
              onToggleFavourite={onToggleFavourite}
              onSelect={onSelectRestaurant}
              className="w-[255px] sm:w-[275px] shrink-0 snap-start"
            />
          ))}
        </div>
      </section>

      {/* SECTION 5: THINGS TO DO IN ZAMBIA (12 Attractions Horizontal Carousel) */}
      <section
        id="things-to-do-section"
        aria-labelledby="things-to-do-heading"
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 border-b border-black/[0.06] scroll-mt-6"
      >
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <h2
              id="things-to-do-heading"
              className="text-2xl sm:text-3xl font-display font-extrabold text-[#002B11] tracking-tight"
            >
              Things to Do in Zambia
            </h2>
            <p className="text-sm text-[#002B11]/65 mt-1">
              Iconic natural wonders, national parks, and cultural landmarks rated by travelers across all provinces.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollThingsToDo('left')}
              disabled={!canScrollThingsLeft}
              aria-label="Scroll Things to Do in Zambia left"
              className="hidden sm:inline-flex w-9 h-9 rounded-full border border-black/15 bg-white hover:border-[#002B11] hover:bg-[#F2F2F2] disabled:opacity-35 disabled:hover:border-black/15 disabled:hover:bg-white disabled:cursor-default items-center justify-center text-[#002B11] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollThingsToDo('right')}
              disabled={!canScrollThingsRight}
              aria-label="Scroll Things to Do in Zambia right"
              className="hidden sm:inline-flex w-9 h-9 rounded-full border border-black/15 bg-white hover:border-[#002B11] hover:bg-[#F2F2F2] disabled:opacity-35 disabled:hover:border-black/15 disabled:hover:bg-white disabled:cursor-default items-center justify-center text-[#002B11] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenTopThingsToDo}
              className="sm:ml-1 text-xs sm:text-sm font-bold text-[#002B11] hover:text-[#00AA6C] underline underline-offset-4 cursor-pointer shrink-0 whitespace-nowrap"
            >
              See all
            </button>
          </div>
        </div>

        {activeCategory &&
          activeCategory !== 'all' &&
          activeCategory !== 'accommodation' &&
          activeCategory !== 'restaurants' &&
          activeCategory !== 'transport' && (
            <div className="mb-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#E7F4EC] border border-[#00AA6C]/30 text-xs font-semibold text-[#002B11]">
              <span>
                Category filter:{' '}
                <strong className="text-[#00AA6C]">
                  {CATEGORY_LABELS[activeCategory]}
                </strong>{' '}
                ({displayedAttractions.length} experiences)
              </span>
              {onSelectCategory && (
                <button
                  type="button"
                  onClick={() => onSelectCategory('all')}
                  className="text-[11px] text-[#002B11]/60 hover:text-[#002B11] underline ml-1 cursor-pointer"
                >
                  View all
                </button>
              )}
            </div>
          )}

        <div
          ref={thingsToDoScrollRef}
          onScroll={updateThingsScrollButtons}
          aria-label="Things to Do in Zambia attractions carousel"
          className="flex flex-nowrap gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
        >
          {displayedAttractions.map((attraction) => (
            <DiscoveryItemCard
              key={attraction.id}
              item={attraction}
              isFavourite={favouriteIds.has(attraction.id)}
              onToggleFavourite={onToggleFavourite}
              onSelect={onSelectDiscoveryItem}
              showStarBadge
              className="w-[255px] sm:w-[275px] shrink-0 snap-start"
            />
          ))}
        </div>
      </section>

      {/* SECTION 6: TRANSPORT SERVICES AND PROVIDERS IN ZAMBIA */}
      <section
        id="transport-section"
        aria-labelledby="transport-heading"
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 border-b border-black/[0.06] scroll-mt-6"
      >
        <div className="flex items-end justify-between gap-4 mb-5">
          <div>
            <h2
              id="transport-heading"
              className="text-2xl sm:text-3xl font-display font-extrabold text-[#002B11] tracking-tight"
            >
              Transport Services and Providers in Zambia
            </h2>
            <p className="text-sm text-[#002B11]/65 mt-1 max-w-3xl">
              Discover reliable airport transfers, private 4x4 safari vehicle hire, car rentals, domestic flights, air charters and chauffeured transport across Zambia.
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollTransport('left')}
              disabled={!canScrollTransportLeft}
              aria-label="Scroll Transport Services and Providers in Zambia left"
              className="hidden sm:inline-flex w-9 h-9 rounded-full border border-black/15 bg-white hover:border-[#002B11] hover:bg-[#F2F2F2] disabled:opacity-35 disabled:hover:border-black/15 disabled:hover:bg-white disabled:cursor-default items-center justify-center text-[#002B11] transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollTransport('right')}
              disabled={!canScrollTransportRight}
              aria-label="Scroll Transport Services and Providers in Zambia right"
              className="hidden sm:inline-flex w-9 h-9 rounded-full border border-black/15 bg-white hover:border-[#002B11] hover:bg-[#F2F2F2] disabled:opacity-35 disabled:hover:border-black/15 disabled:hover:bg-white disabled:cursor-default items-center justify-center text-[#002B11] transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onOpenTransportPage ?? onBrowseAllDirectory}
              className="sm:ml-1 text-xs sm:text-sm font-bold text-[#002B11] hover:text-[#00AA6C] underline underline-offset-4 cursor-pointer shrink-0 whitespace-nowrap"
            >
              See all
            </button>
          </div>
        </div>

        <div
          ref={transportScrollRef}
          onScroll={updateTransportScrollButtons}
          aria-label="Transport Services and Providers in Zambia carousel"
          className="flex flex-nowrap gap-4 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-2"
        >
          {featuredTransportProviders.map((provider) => (
            <TransportShowcaseCard
              key={provider.id}
              provider={provider}
              isFavourite={favouriteIds.has(provider.id)}
              onToggleFavourite={onToggleFavourite}
              onSelect={onSelectAccommodationListing}
              className="w-[82vw] sm:w-[320px] lg:w-[calc((100%-48px)/3.3)] shrink-0 snap-start"
            />
          ))}
        </div>
      </section>

      {/* SECTION 4: TRENDING IN THE FORUMS */}
      <section
        aria-labelledby="forums-heading"
        className="bg-[#F2F2F2]/70 border-b border-black/[0.06]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-end justify-between gap-4 mb-6">
            <div>
              <h2
                id="forums-heading"
                className="text-2xl sm:text-3xl font-display font-extrabold text-[#002B11] tracking-tight"
              >
                Trending in the Forums
              </h2>
              <p className="text-sm text-[#002B11]/65 mt-1">
                Real trip-planning conversations, camp pairings, and seasonal tips from Zambia travelers.
              </p>
            </div>
            <button
              type="button"
              onClick={() => onOpenSeeAll('forums')}
              className="text-xs sm:text-sm font-bold text-[#002B11] hover:text-[#00AA6C] underline underline-offset-4 cursor-pointer shrink-0 whitespace-nowrap"
            >
              See all
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {FORUM_DISCUSSIONS.map((thread) => (
              <button
                key={thread.id}
                type="button"
                onClick={() => onSelectForum(thread)}
                className="group text-left bg-white rounded-2xl border border-black/[0.08] p-5 flex flex-col justify-between gap-4 hover:-translate-y-0.5 hover:shadow-md hover:border-[#00AA6C]/50 transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-semibold text-[#00AA6C]">
                      <span className="w-8 h-8 rounded-full bg-[#34E0A1]/20 flex items-center justify-center text-[#002B11]">
                        <MessageSquareText className="w-4 h-4" />
                      </span>
                      <span>{thread.category}</span>
                    </span>
                    <span className="text-[11px] text-[#002B11]/50">
                      {thread.lastActive}
                    </span>
                  </div>

                  <h3 className="text-base font-display font-bold text-[#002B11] group-hover:text-[#00AA6C] transition-colors leading-snug">
                    {thread.title}
                  </h3>

                  <p className="text-xs text-[#002B11]/65 leading-relaxed line-clamp-3">
                    {thread.excerpt}
                  </p>
                </div>

                <div className="pt-3 border-t border-black/[0.06] flex items-center justify-between text-xs text-[#002B11]/70">
                  <span>
                    By <strong className="text-[#002B11]">{thread.author}</strong>
                  </span>
                  <span className="font-mono font-semibold text-[#002B11] tabular-nums">
                    {thread.repliesCount} replies
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: ZAMBIA IS GREAT FOR */}
      <section
        aria-labelledby="great-for-heading"
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12"
      >
        <div>
          <h2
            id="great-for-heading"
            className="text-2xl sm:text-3xl font-display font-extrabold text-[#002B11] tracking-tight"
          >
            Zambia is great for
          </h2>
          <p className="text-sm text-[#002B11]/65 mt-1">
            Curated collections across adrenaline rafting, world-renowned safari camps, and Zambia’s great outdoors.
          </p>
        </div>

        <HorizontalCollectionRow
          title="High-Octane"
          subtitle="White-water rafting, gorge swings, helicopter flights & thrilling river expeditions."
          items={HIGH_OCTANE_COLLECTION}
          seeAllSection="high-octane"
          favouriteIds={favouriteIds}
          onToggleFavourite={onToggleFavourite}
          onSelectItem={onSelectDiscoveryItem}
          onOpenSeeAll={onOpenSeeAll}
        />

        <HorizontalCollectionRow
          title="Resorts"
          subtitle="Award-winning riverside lodges and intimate bushcamps in South Luangwa, Lower Zambezi & Livingstone."
          illustrativeNote="Imagery shown represents Zambian safari landscapes and camp settings; click any property for details and Trip Bill estimates."
          items={RESORTS_COLLECTION}
          seeAllSection="resorts"
          favouriteIds={favouriteIds}
          onToggleFavourite={onToggleFavourite}
          onSelectItem={onSelectDiscoveryItem}
          onOpenSeeAll={onOpenSeeAll}
        />

        <HorizontalCollectionRow
          title="The Great Outdoors"
          subtitle="Victoria Falls viewpoints, Devil’s Pool, private wildlife reserves & scenic flights."
          items={GREAT_OUTDOORS_COLLECTION}
          seeAllSection="great-outdoors"
          favouriteIds={favouriteIds}
          onToggleFavourite={onToggleFavourite}
          onSelectItem={onSelectDiscoveryItem}
          onOpenSeeAll={onOpenSeeAll}
        />
      </section>

      {/* SECTION 6: SPONSORED DISCOVERY BANNER */}
      <section
        aria-label="Explore More of Zambia"
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pb-12"
      >
        <div className="relative rounded-2xl overflow-hidden bg-[#002B11] min-h-[280px] sm:min-h-[320px] flex items-center">
          <img
            src="/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
            alt="Open 4x4 safari vehicle observing elephants along the Zambezi River at golden hour"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#002B11]/95 via-[#002B11]/75 to-[#002B11]/25"
            aria-hidden="true"
          />

          <div className="relative z-10 p-7 sm:p-10 lg:p-12 max-w-2xl space-y-4">
            <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#34E0A1]">
              Featured Zambian Journey
            </span>
            <h2 className="text-2xl sm:text-4xl font-display font-extrabold text-white tracking-tight leading-tight text-balance">
              Explore More of Zambia
            </h2>
            <p className="text-sm sm:text-base text-white/85 leading-relaxed">
              Pair thundering mist at Victoria Falls with walking safaris in South Luangwa and tranquil canoe channels in Lower Zambezi—plan your multi-stop circuit in one unified Trip Bill.
            </p>
            <div className="pt-1">
              <button
                type="button"
                onClick={onExploreSponsored}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white font-display font-bold text-sm transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                Explore Now
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 7: BEST CITIES AND DESTINATIONS TO VISIT IN ZAMBIA */}
      <section
        aria-labelledby="best-cities-heading"
        className="bg-[#F2F2F2]/70 border-y border-black/[0.06]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="mb-6">
            <h2
              id="best-cities-heading"
              className="text-2xl sm:text-3xl font-display font-extrabold text-[#002B11] tracking-tight"
            >
              Best Cities and Destinations to Visit in Zambia
            </h2>
            <p className="text-sm text-[#002B11]/65 mt-1">
              Explore top towns, lakeshores, and safari gateways across Zambia’s provinces.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {BEST_CITIES_ZAMBIA.map((city) => (
              <button
                key={city.id}
                type="button"
                onClick={() => onSelectDestination(city)}
                className="group relative rounded-2xl overflow-hidden text-left border border-black/[0.08] bg-[#002B11] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C] cursor-pointer"
              >
                <DiscoveryArtwork
                  title={city.name}
                  imageUrl={city.imageUrl}
                  artworkKey={city.artworkKey}
                  aspectClass="aspect-[4/3]"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#001D0C]/90 via-[#001D0C]/30 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-3.5">
                  <div className="text-base sm:text-lg font-display font-extrabold text-white leading-tight group-hover:text-[#34E0A1] transition-colors">
                    {city.name}
                  </div>
                  <div className="text-[11px] text-white/80 mt-0.5 flex items-center gap-1 truncate">
                    <MapPin className="w-3 h-3 text-[#34E0A1] shrink-0" />
                    <span className="truncate">{city.province}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 8: ZAMBIA TRAVEL TIPS (7 Expandable FAQ Cards) */}
      <section
        aria-labelledby="travel-tips-heading"
        className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-16"
      >
        <div className="max-w-4xl">
          <h2
            id="travel-tips-heading"
            className="text-2xl sm:text-3xl font-display font-extrabold text-[#002B11] tracking-tight"
          >
            Zambia Travel Tips
          </h2>
          <p className="text-sm text-[#002B11]/70 mt-1">
            Everything you need to know before exploring Zambia.
          </p>

          <div className="mt-4 mb-6 flex items-start gap-2.5 p-3.5 rounded-xl bg-[#F2F2F2] border border-black/[0.07] text-xs text-[#002B11]/75 leading-relaxed">
            <Info className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
            <span>
              <strong>Travel planning note:</strong> Answers below are informational guidance generated to help plan your itinerary. Always verify current flight schedules, visa rules, and park entry regulations with official Zambian authorities before traveling.
            </span>
          </div>

          <div className="space-y-3">
            {ZAMBIA_TRAVEL_TIPS.map((faq) => {
              const isOpen = openFaqIds.has(faq.id);
              return (
                <div
                  key={faq.id}
                  className="rounded-2xl border border-black/[0.09] bg-white overflow-hidden transition-colors hover:border-black/20"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleFaq(faq.id)}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C]"
                  >
                    <span className="text-sm sm:text-[15px] font-display font-bold text-[#002B11] leading-snug">
                      {faq.question}
                    </span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#00AA6C] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-4 pt-3 text-xs sm:text-sm text-[#002B11]/75 leading-relaxed border-t border-black/[0.05] mt-1">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
