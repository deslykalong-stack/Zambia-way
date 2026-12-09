import React, { useMemo } from 'react';
import { ArrowRight, Heart, MapPin, Trash2, X } from 'lucide-react';
import {
  ACCOMMODATION_DATABASE,
  AccommodationProperty,
  accommodationToListing,
} from '../data/accommodationData';
import {
  GREAT_OUTDOORS_COLLECTION,
  HIGH_OCTANE_COLLECTION,
  RESORTS_COLLECTION,
  THINGS_TO_DO_ATTRACTIONS,
  DiscoveryItem,
} from '../data/discoveryData';
import {
  FEATURED_RESTAURANTS,
  RESTAURANTS_DATABASE,
  RestaurantEntry,
} from '../data/restaurantsData';
import { LOADED_ATTRACTIONS } from '../data/topAttractionsData';
import {
  TRANSPORT_PROVIDERS_DATABASE,
  transportProviderToListing,
} from '../data/transportData';
import {
  PLACES_TO_STAY_LISTINGS,
  TRANSPORT_SERVICES_LISTINGS,
} from '../data/catalog';
import { Listing } from '../types/booking';
import { BubbleRating } from './BubbleRating';

interface ResolvedFavourite {
  id: string;
  title: string;
  categoryLabel: string;
  location: string;
  rating: number | null;
  reviewCount: number | null;
  imageUrl?: string;
  onOpen: () => void;
}

interface SavedFavouritesModalProps {
  isOpen: boolean;
  favouriteIds: Set<string>;
  onToggleFavourite: (id: string) => void;
  onClose: () => void;
  onOpenAccommodationListing: (listing: Listing) => void;
  onOpenRestaurant: (restaurant: RestaurantEntry) => void;
  onOpenDiscoveryItem: (item: DiscoveryItem) => void;
  onOpenTopThingsToDo: () => void;
  onOpenAccommodationPage: () => void;
  onOpenRestaurantsPage: () => void;
  onOpenTransportPage: () => void;
}

export const SavedFavouritesModal: React.FC<SavedFavouritesModalProps> = ({
  isOpen,
  favouriteIds,
  onToggleFavourite,
  onClose,
  onOpenAccommodationListing,
  onOpenRestaurant,
  onOpenDiscoveryItem,
  onOpenTopThingsToDo,
  onOpenAccommodationPage,
  onOpenRestaurantsPage,
  onOpenTransportPage,
}) => {
  const resolvedFavourites = useMemo<ResolvedFavourite[]>(() => {
    if (!isOpen || favouriteIds.size === 0) return [];

    const results: ResolvedFavourite[] = [];
    const seen = new Set<string>();

    const pushIfFavourited = (item: ResolvedFavourite) => {
      if (favouriteIds.has(item.id) && !seen.has(item.id)) {
        seen.add(item.id);
        results.push(item);
      }
    };

    const allDiscovery: DiscoveryItem[] = [
      ...THINGS_TO_DO_ATTRACTIONS,
      ...HIGH_OCTANE_COLLECTION,
      ...RESORTS_COLLECTION,
      ...GREAT_OUTDOORS_COLLECTION,
    ];
    for (const item of allDiscovery) {
      pushIfFavourited({
        id: item.id,
        title: item.title,
        categoryLabel: item.category,
        location: item.location,
        rating: item.rating,
        reviewCount: item.reviewCount,
        imageUrl: item.imageUrl,
        onOpen: () => {
          onClose();
          onOpenDiscoveryItem(item);
        },
      });
    }

    for (const prop of ACCOMMODATION_DATABASE as AccommodationProperty[]) {
      pushIfFavourited({
        id: prop.id,
        title: prop.name,
        categoryLabel: prop.accommodationSubtypeLabel || prop.propertyType || 'Accommodation',
        location: `${prop.city}, Zambia`,
        rating: prop.rating,
        reviewCount: prop.reviewCount,
        imageUrl: prop.images[0],
        onOpen: () => {
          onClose();
          onOpenAccommodationListing(accommodationToListing(prop));
        },
      });
    }

    for (const listing of PLACES_TO_STAY_LISTINGS) {
      pushIfFavourited({
        id: listing.id,
        title: listing.title,
        categoryLabel: listing.subcategory || 'Accommodation',
        location: `${listing.city}, Zambia`,
        rating: listing.rating,
        reviewCount: listing.reviewCount,
        imageUrl: listing.imageUrl,
        onOpen: () => {
          onClose();
          onOpenAccommodationListing(listing);
        },
      });
    }

    for (const rest of [...FEATURED_RESTAURANTS, ...RESTAURANTS_DATABASE]) {
      pushIfFavourited({
        id: rest.id,
        title: rest.name,
        categoryLabel: rest.cuisines[0] || 'Restaurant',
        location: `${rest.city}, Zambia`,
        rating: rest.rating,
        reviewCount: rest.reviewCount,
        imageUrl: rest.images[0],
        onOpen: () => {
          onClose();
          onOpenRestaurant(rest);
        },
      });
    }

    for (const attr of LOADED_ATTRACTIONS) {
      pushIfFavourited({
        id: attr.id,
        title: attr.name,
        categoryLabel: attr.categoryLabel || 'Attraction',
        location: attr.location || 'Zambia',
        rating: attr.rating ?? null,
        reviewCount: attr.reviewCount ?? null,
        imageUrl: attr.imageUrl,
        onOpen: () => {
          onClose();
          onOpenTopThingsToDo();
        },
      });
    }

    for (const provider of TRANSPORT_PROVIDERS_DATABASE) {
      pushIfFavourited({
        id: provider.id,
        title: provider.name,
        categoryLabel: provider.primaryCategoryLabel,
        location: provider.locationLabel,
        rating: provider.rating,
        reviewCount: provider.reviewCount,
        imageUrl: provider.imageUrl,
        onOpen: () => {
          onClose();
          onOpenAccommodationListing(transportProviderToListing(provider));
        },
      });
    }

    for (const listing of TRANSPORT_SERVICES_LISTINGS) {
      pushIfFavourited({
        id: listing.id,
        title: listing.title,
        categoryLabel: listing.subcategory || 'Transport',
        location: `${listing.city}, Zambia`,
        rating: listing.rating,
        reviewCount: listing.reviewCount,
        imageUrl: listing.imageUrl,
        onOpen: () => {
          onClose();
          onOpenAccommodationListing(listing);
        },
      });
    }

    return results;
  }, [
    isOpen,
    favouriteIds,
    onClose,
    onOpenDiscoveryItem,
    onOpenAccommodationListing,
    onOpenRestaurant,
    onOpenTopThingsToDo,
  ]);

  if (!isOpen) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Saved Favourites"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-hidden flex flex-col shadow-2xl border border-black/10">
        <div className="px-6 py-4 border-b border-black/[0.08] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-[#EDF8F3] text-[#00AA6C] flex items-center justify-center shrink-0">
              <Heart className="w-4 h-4 fill-current" />
            </span>
            <div>
              <h2 className="text-lg font-display font-extrabold text-[#002B11]">
                Saved Favourites
              </h2>
              <p className="text-xs text-[#002B11]/65 tabular-nums">
                {resolvedFavourites.length}{' '}
                {resolvedFavourites.length === 1 ? 'saved place' : 'saved places'} across Zambia
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close saved favourites"
            className="w-9 h-9 rounded-full bg-[#F2F2F2] hover:bg-[#E5ECE7] flex items-center justify-center text-[#002B11] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto thin-scrollbar flex-1">
          {resolvedFavourites.length === 0 ? (
            <div className="py-10 px-4 text-center space-y-4">
              <div className="w-12 h-12 mx-auto rounded-full bg-[#F2F2F2] text-[#00AA6C] flex items-center justify-center">
                <Heart className="w-5 h-5" />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base font-display font-bold text-[#002B11]">
                  No saved favourites yet
                </h3>
                <p className="text-xs sm:text-sm text-[#002B11]/65 max-w-md mx-auto">
                  Tap the heart icon on any lodge, restaurant, transport provider, or attraction across Zambia to save it here for quick planning.
                </p>
              </div>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAccommodationPage();
                  }}
                  className="px-4 py-2 rounded-full bg-[#002B11] hover:bg-[#003D18] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Places to Stay
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenRestaurantsPage();
                  }}
                  className="px-4 py-2 rounded-full bg-[#F2F2F2] hover:bg-[#E5ECE7] text-[#002B11] text-xs font-bold transition-colors cursor-pointer"
                >
                  Restaurants
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenTopThingsToDo();
                  }}
                  className="px-4 py-2 rounded-full bg-[#F2F2F2] hover:bg-[#E5ECE7] text-[#002B11] text-xs font-bold transition-colors cursor-pointer"
                >
                  Things to Do
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenTransportPage();
                  }}
                  className="px-4 py-2 rounded-full bg-[#F2F2F2] hover:bg-[#E5ECE7] text-[#002B11] text-xs font-bold transition-colors cursor-pointer"
                >
                  Transport
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              {resolvedFavourites.map((fav) => (
                <div
                  key={fav.id}
                  className="p-3.5 rounded-xl border border-black/[0.08] bg-white hover:border-[#00AA6C]/50 transition-colors flex items-center justify-between gap-3"
                >
                  <button
                    type="button"
                    onClick={fav.onOpen}
                    className="flex items-center gap-3.5 min-w-0 flex-1 text-left cursor-pointer group"
                  >
                    {fav.imageUrl ? (
                      <img
                        src={fav.imageUrl}
                        alt={fav.title}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-lg object-cover shrink-0 bg-[#E7EFEA]"
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-lg bg-[#EDF8F3] text-[#00AA6C] flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5" />
                      </div>
                    )}
                    <div className="min-w-0 space-y-1">
                      <div className="text-xs font-semibold text-[#00AA6C] truncate">
                        {fav.categoryLabel} · {fav.location}
                      </div>
                      <div className="text-sm font-display font-bold text-[#002B11] group-hover:text-[#00AA6C] transition-colors truncate">
                        {fav.title}
                      </div>
                      {fav.rating !== null && fav.reviewCount !== null && (
                        <BubbleRating
                          rating={fav.rating}
                          reviewCount={fav.reviewCount}
                          size="sm"
                        />
                      )}
                    </div>
                  </button>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={fav.onOpen}
                      aria-label={`View ${fav.title}`}
                      className="w-9 h-9 rounded-full bg-[#F2F2F2] hover:bg-[#E5ECE7] text-[#002B11] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavourite(fav.id)}
                      aria-label={`Remove ${fav.title} from favourites`}
                      className="w-9 h-9 rounded-full bg-[#FFF2F2] hover:bg-[#FFE3E3] text-[#B91C1C] flex items-center justify-center transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
