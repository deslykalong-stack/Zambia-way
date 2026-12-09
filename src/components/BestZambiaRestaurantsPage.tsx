import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Globe,
  Heart,
  Home,
  MapPin,
  Utensils,
} from 'lucide-react';
import {
  LUSAKA_FEATURED_COLLECTIONS,
  RESTAURANTS_DATABASE,
  RestaurantCollectionId,
  RestaurantDestination,
  RestaurantDestinationName,
  RestaurantEntry,
  ZAMBIA_RESTAURANT_DESTINATIONS,
} from '../data/restaurantsData';
import { BubbleRating } from './BubbleRating';

interface BestZambiaRestaurantsPageProps {
  onSelectDestination: (destination: RestaurantDestinationName) => void;
  onBrowseAllRestaurants: () => void;
  onNavigateHome: () => void;
  favouriteIds: Set<string>;
  onToggleFavourite: (id: string) => void;
  onSelectRestaurant: (restaurant: RestaurantEntry) => void;
  onSelectCollection: (collectionId: RestaurantCollectionId) => void;
}

interface DestinationCardProps {
  destination: RestaurantDestination;
  onSelect: (name: RestaurantDestinationName) => void;
}

const DestinationCard: React.FC<DestinationCardProps> = ({
  destination,
  onSelect,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onSelect(destination.name)}
      aria-label={`${destination.rank}. ${destination.name} — ${destination.countLabel}`}
      className="group text-left flex flex-col w-full cursor-pointer rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C] focus-visible:ring-offset-4"
    >
      <div className="relative w-full aspect-[16/10] rounded-xl sm:rounded-2xl overflow-hidden bg-[#E9EFEA] border border-black/[0.06]">
        {!imgFailed && destination.imageUrl ? (
          <img
            src={destination.imageUrl}
            alt={destination.imageAlt}
            loading={destination.rank <= 6 ? 'eager' : 'lazy'}
            referrerPolicy="no-referrer"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center bg-[#E4ECE6] text-[#002B11] p-4 text-center">
            <Utensils className="w-7 h-7 text-[#00AA6C]" />
            <span className="mt-1.5 text-xs font-display font-bold">
              {destination.name}
            </span>
          </div>
        )}
      </div>

      <div className="pt-2.5 sm:pt-3.5 px-0.5">
        <h2 className="text-[15px] sm:text-xl font-display font-extrabold text-[#002B11] leading-snug group-hover:text-[#00AA6C] transition-colors">
          <span className="tabular-nums">{destination.rank}. </span>
          {destination.name}
        </h2>
        <p className="mt-0.5 text-xs sm:text-sm font-medium text-[#002B11]/65 group-hover:text-[#002B11] transition-colors">
          {destination.countLabel}
        </p>
      </div>
    </button>
  );
};

interface CollectionRestaurantCardProps {
  restaurant: RestaurantEntry;
  displayIndex: number;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
  onSelect: (restaurant: RestaurantEntry) => void;
}

const CollectionRestaurantCard: React.FC<CollectionRestaurantCardProps> = ({
  restaurant,
  displayIndex,
  isFavourite,
  onToggleFavourite,
  onSelect,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <article className="group w-[265px] sm:w-[285px] shrink-0 snap-start bg-white rounded-2xl border border-black/[0.08] overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative aspect-[16/10] bg-[#E9EFEA] overflow-hidden">
        <button
          type="button"
          onClick={() => onSelect(restaurant)}
          aria-label={`View details for ${restaurant.name}`}
          className="block w-full h-full cursor-pointer"
        >
          {restaurant.images[0] && !imgFailed ? (
            <img
              src={restaurant.images[0]}
              alt={`${restaurant.name} in ${restaurant.city}, Zambia`}
              referrerPolicy="no-referrer"
              loading="lazy"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Utensils className="w-6 h-6 text-[#00AA6C]" />
            </div>
          )}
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
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center shadow-sm cursor-pointer transition-colors ${
            isFavourite
              ? 'bg-[#002B11] text-[#34E0A1]'
              : 'bg-white/95 hover:bg-white text-[#002B11]'
          }`}
        >
          <Heart className="w-3.5 h-3.5" fill={isFavourite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
        <button
          type="button"
          onClick={() => onSelect(restaurant)}
          className="text-left space-y-1.5 cursor-pointer"
        >
          <h4 className="text-sm sm:text-[15px] font-display font-extrabold text-[#002B11] line-clamp-1 group-hover:text-[#00AA6C] transition-colors">
            <span className="tabular-nums mr-1">{displayIndex}.</span>
            {restaurant.name}
          </h4>

          {restaurant.rating !== null ? (
            <div className="flex items-center gap-1.5 flex-wrap">
              <BubbleRating
                rating={restaurant.rating}
                reviewCount={restaurant.reviewCount ?? undefined}
                size="sm"
              />
              {restaurant.reviewCount !== null && (
                <span className="text-[11px] text-[#002B11]/60 tabular-nums">
                  {restaurant.reviewCount.toLocaleString()}{' '}
                  {restaurant.reviewCount === 1 ? 'review' : 'reviews'}
                </span>
              )}
            </div>
          ) : (
            <p className="text-[11px] font-medium text-[#002B11]/55 line-clamp-1">
              {restaurant.establishmentTypes.join(', ')}
            </p>
          )}

          <p className="text-xs font-medium text-[#002B11]/80 line-clamp-1">
            {restaurant.cuisineLabel}
            {restaurant.priceCategory ? (
              <span className="font-bold text-[#002B11]">
                {' '}
                · {restaurant.priceCategory}
              </span>
            ) : null}
          </p>

          <p className="text-[11px] text-[#002B11]/65 flex items-center gap-1 line-clamp-1">
            <Globe className="w-3 h-3 text-[#00AA6C] shrink-0" />
            <span className="truncate">
              {restaurant.cuisineOrigins.join(', ')}
            </span>
          </p>
        </button>

        <div className="pt-2.5 border-t border-black/[0.06] flex items-center justify-between gap-2 text-[11px] font-semibold text-[#002B11]/70">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="w-3 h-3 text-[#00AA6C] shrink-0" />
            <span className="truncate">{restaurant.neighborhood}</span>
          </span>
          <button
            type="button"
            onClick={() => onSelect(restaurant)}
            className="text-[#00AA6C] hover:text-[#002B11] inline-flex items-center gap-0.5 shrink-0 font-bold cursor-pointer"
          >
            <span>Details</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </article>
  );
};

interface CollectionHorizontalRowProps {
  title: string;
  subtitle: string;
  items: RestaurantEntry[];
  favouriteIds: Set<string>;
  onToggleFavourite: (id: string) => void;
  onSelectRestaurant: (restaurant: RestaurantEntry) => void;
  onSeeAll: () => void;
}

const CollectionHorizontalRow: React.FC<CollectionHorizontalRowProps> = ({
  title,
  subtitle,
  items,
  favouriteIds,
  onToggleFavourite,
  onSelectRestaurant,
  onSeeAll,
}) => {
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const scrollRow = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: dir === 'left' ? -step : step, behavior: 'smooth' });
  };

  return (
    <div className="space-y-3.5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
        <div>
          <h3 className="text-lg sm:text-xl font-display font-extrabold text-[#002B11] tracking-tight">
            {title}
          </h3>
          <p className="text-xs sm:text-sm text-[#002B11]/65">{subtitle}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => scrollRow('left')}
            aria-label={`Scroll ${title} left`}
            className="hidden sm:inline-flex w-8 h-8 rounded-full border border-black/15 bg-white hover:border-[#002B11] items-center justify-center text-[#002B11] cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollRow('right')}
            aria-label={`Scroll ${title} right`}
            className="hidden sm:inline-flex w-8 h-8 rounded-full border border-black/15 bg-white hover:border-[#002B11] items-center justify-center text-[#002B11] cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onSeeAll}
            className="text-xs sm:text-sm font-bold text-[#002B11] hover:text-[#00AA6C] underline underline-offset-4 cursor-pointer whitespace-nowrap ml-1"
          >
            See All ({items.length})
          </button>
        </div>
      </div>

      <div
        ref={scrollRef}
        className="flex gap-3.5 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1"
      >
        {items.map((item, idx) => (
          <CollectionRestaurantCard
            key={`${title}-${item.id}`}
            restaurant={item}
            displayIndex={idx + 1}
            isFavourite={favouriteIds.has(item.id)}
            onToggleFavourite={onToggleFavourite}
            onSelect={onSelectRestaurant}
          />
        ))}
      </div>
    </div>
  );
};

export const BestZambiaRestaurantsPage: React.FC<BestZambiaRestaurantsPageProps> = ({
  onSelectDestination,
  onBrowseAllRestaurants,
  onNavigateHome,
  favouriteIds,
  onToggleFavourite,
  onSelectRestaurant,
  onSelectCollection,
}) => {
  const [isCollectionsExpanded, setIsCollectionsExpanded] = useState(true);

  const restaurantMapById = useMemo(
    () => new Map<string, RestaurantEntry>(RESTAURANTS_DATABASE.map((r) => [r.id, r])),
    []
  );

  return (
    <div className="no-print bg-white min-h-screen">
      {/* Page Header Section */}
      <div className="border-b border-black/[0.08] bg-[#FAFAFA]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-4">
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
            <span className="font-semibold text-[#002B11]">
              Best Zambia Restaurants
            </span>
          </nav>

          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div>
                <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-[#00AA6C]">
                  Restaurants in Zambia
                </p>
                <h1 className="text-2xl sm:text-4xl font-display font-extrabold text-[#002B11] tracking-tight mt-0.5">
                  Best Zambia Restaurants
                </h1>
              </div>
            </div>

            <button
              type="button"
              onClick={onBrowseAllRestaurants}
              className="inline-flex items-center gap-1.5 self-start sm:self-auto px-4 py-2.5 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Browse all loaded restaurants</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* 28 Destinations 2-Column Discovery Grid */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="grid grid-cols-2 gap-x-4 gap-y-7 sm:gap-x-8 sm:gap-y-10 max-w-5xl">
          {ZAMBIA_RESTAURANT_DESTINATIONS.map((destination) => (
            <DestinationCard
              key={destination.name}
              destination={destination}
              onSelect={onSelectDestination}
            />
          ))}
        </div>
      </div>

      {/* Featured Restaurant Collections in Lusaka Section (Below all 28 destinations) */}
      <section
        aria-labelledby="featured-lusaka-collections-heading"
        className="border-t border-black/[0.08] bg-[#FAFAFA]"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-24 lg:pb-16 space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2
                id="featured-lusaka-collections-heading"
                className="text-2xl sm:text-3xl font-display font-extrabold text-[#002B11] tracking-tight"
              >
                Featured Restaurant Collections in Lusaka
              </h2>
              <p className="text-sm text-[#002B11]/65 mt-1">
                Explore curated Lusaka dining groups or click See All on any collection to filter the full directory below.
              </p>
            </div>

            <button
              type="button"
              aria-expanded={isCollectionsExpanded}
              onClick={() => setIsCollectionsExpanded((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white border border-black/15 hover:border-[#002B11] text-xs font-bold text-[#002B11] transition-colors cursor-pointer"
            >
              <span>
                {isCollectionsExpanded
                  ? 'Collapse Collections'
                  : 'Expand Collections'}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-[#00AA6C] transition-transform ${
                  isCollectionsExpanded ? 'rotate-180' : ''
                }`}
              />
            </button>
          </div>

          {isCollectionsExpanded && (
            <div className="space-y-9">
              {LUSAKA_FEATURED_COLLECTIONS.map((col) => {
                const colItems = col.restaurantIds
                  .map((id) => restaurantMapById.get(id))
                  .filter((item): item is RestaurantEntry => Boolean(item));

                return (
                  <CollectionHorizontalRow
                    key={col.id}
                    title={col.title}
                    subtitle={col.subtitle}
                    items={colItems}
                    favouriteIds={favouriteIds}
                    onToggleFavourite={onToggleFavourite}
                    onSelectRestaurant={onSelectRestaurant}
                    onSeeAll={() => onSelectCollection(col.id)}
                  />
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
