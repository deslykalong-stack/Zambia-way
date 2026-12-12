import {
  ACCOMMODATION_DATABASE,
  AccommodationProperty,
} from '../data/accommodationData';
import {
  BEST_CITIES_ZAMBIA,
  DestinationHighlight,
  DiscoveryItem,
  GREAT_OUTDOORS_COLLECTION,
  HIGH_OCTANE_COLLECTION,
  RESORTS_COLLECTION,
  THINGS_TO_DO_ATTRACTIONS,
} from '../data/discoveryData';
import {
  RESTAURANTS_DATABASE,
  RestaurantEntry,
} from '../data/restaurantsData';
import {
  LOADED_ATTRACTIONS,
  TopAttractionEntry,
} from '../data/topAttractionsData';
import {
  TRANSPORT_PROVIDERS_DATABASE,
  TransportProviderRecord,
} from '../data/transportData';
import {
  AvailabilityStatus,
  BookingCategory,
  PillarBookingGroup,
} from '../types/booking';

export type TripPlannerSectionKey =
  | 'accommodation'
  | 'transport'
  | 'activities'
  | 'restaurants';

export const mapCategoryToTripSection = (
  category: BookingCategory
): TripPlannerSectionKey => {
  if (category === 'accommodation') return 'accommodation';
  if (category === 'transport') return 'transport';
  if (category === 'restaurants') return 'restaurants';
  return 'activities';
};

export const mapCategoryToPillarGroup = (
  category: BookingCategory
): PillarBookingGroup => {
  if (category === 'accommodation') return 'accommodation';
  if (category === 'transport') return 'transport';
  if (category === 'restaurants') return 'restaurants';
  return 'tours-safaris';
};

export const estimateAvailabilityStatus = (
  hasPrice: boolean,
  rating?: number | null
): { status: AvailabilityStatus; note: string } => {
  if (!hasPrice) {
    return {
      status: 'On Request',
      note: 'Supplier confirms dates & seasonal tariff upon booking request.',
    };
  }
  if (typeof rating === 'number' && rating >= 4.7) {
    return {
      status: 'Limited Availability',
      note: 'Popular dates — book early to secure supplier allocation.',
    };
  }
  return {
    status: 'Available',
    note: 'Open for your selected travel dates pending supplier lock.',
  };
};

const getDestinationAliases = (destinationName: string): string[] => {
  const lower = destinationName.toLowerCase().trim();
  if (lower.includes('livingstone') || lower.includes('victoria falls') || lower.includes('mosi-oa-tunya')) {
    return ['livingstone', 'victoria falls', 'mosi-oa-tunya', 'batoka', 'zambezi'];
  }
  if (lower.includes('south luangwa') || lower.includes('kakumbi') || lower.includes('mfuwe')) {
    return ['south luangwa', 'mfuwe', 'kakumbi', 'luangwa'];
  }
  if (lower.includes('lower zambezi') || lower.includes('chiawa')) {
    return ['lower zambezi', 'chiawa', 'chirundu'];
  }
  if (lower.includes('siavonga') || lower.includes('kariba')) {
    return ['siavonga', 'kariba'];
  }
  if (lower.includes('kafue')) {
    return ['kafue', 'busanga'];
  }
  if (lower.includes('lusaka')) {
    return ['lusaka', 'chaminuka', 'kabulonga', 'chongwe'];
  }
  if (lower.includes('ndola')) {
    return ['ndola', 'copperbelt'];
  }
  if (lower.includes('kitwe')) {
    return ['kitwe', 'copperbelt', 'mindolo'];
  }
  if (lower.includes('kabwe')) {
    return ['kabwe', 'mulungushi'];
  }
  if (lower.includes('solwezi')) {
    return ['solwezi', 'north-western', 'kifubwa'];
  }
  if (lower.includes('bangweulu') || lower.includes('samfya')) {
    return ['bangweulu', 'samfya', 'luapula'];
  }
  return [lower];
};

const matchesAliases = (text: string | undefined, aliases: string[]): boolean => {
  if (!text) return false;
  const lower = text.toLowerCase();
  return aliases.some((alias) => lower.includes(alias));
};

export const topAttractionToDiscoveryItem = (
  entry: TopAttractionEntry
): DiscoveryItem => {
  const firstWay = entry.waysToExperience?.[0];
  const isWildlifeOrSafari =
    entry.attractionTypes.includes('Nature & Parks') ||
    entry.headerCategories.includes('Nature & Parks') ||
    entry.categoryLabel.toLowerCase().includes('wildlife') ||
    entry.categoryLabel.toLowerCase().includes('safari');
  const isCulture =
    entry.attractionTypes.includes('Museums') ||
    entry.attractionTypes.includes('Historical Sites') ||
    entry.headerCategories.includes('Museums & Heritage');

  const bookingCategory: BookingCategory = firstWay
    ? firstWay.bookingCategory
    : isWildlifeOrSafari
      ? 'wildlife'
      : isCulture
        ? 'culture'
        : entry.headerCategories.includes('Tours & Adventure')
          ? 'tours-safaris'
          : 'attractions';

  return {
    id: entry.id,
    title: entry.name,
    rating: entry.rating ?? 4.5,
    reviewCount: entry.reviewCount ?? 12,
    category: entry.categoryLabel,
    location: entry.location || 'Zambia',
    summary:
      entry.shortDescription ||
      `${entry.name} is one of Zambia’s curated ${entry.categoryLabel.toLowerCase()} highlights.`,
    highlights: [
      `${entry.categoryLabel} in ${entry.location || 'Zambia'}`,
      ...(entry.verificationNote ? [entry.verificationNote] : []),
      ...(entry.featuredReview
        ? [`Traveler highlight: “${entry.featuredReview.excerpt.slice(0, 110)}...”`]
        : []),
    ],
    imageUrl: entry.imageUrl,
    essentialsTags: entry.isTravellersChoice ? ['travelers-choice', 'outdoors'] : ['outdoors'],
    estimatedPrice: firstWay ? firstWay.price : 35,
    unitLabel: firstWay ? firstWay.unitLabel : 'traveler',
    bookingCategory,
  };
};

export interface DestinationHubBundle {
  destinationName: string;
  highlight: DestinationHighlight;
  stays: AccommodationProperty[];
  restaurants: RestaurantEntry[];
  transport: TransportProviderRecord[];
  thingsToDo: TopAttractionEntry[];
  safarisWildlife: DiscoveryItem[];
  popularAttractions: TopAttractionEntry[];
  recommendedExperiences: DiscoveryItem[];
}

export const getDestinationHubBundle = (
  destinationName: string
): DestinationHubBundle => {
  const aliases = getDestinationAliases(destinationName);

  const highlight: DestinationHighlight = BEST_CITIES_ZAMBIA.find(
    (c) =>
      c.name.toLowerCase() === destinationName.toLowerCase() ||
      c.filterCityMatch?.toLowerCase() === destinationName.toLowerCase() ||
      matchesAliases(c.name, aliases)
  ) || {
    id: `dest-${destinationName.toLowerCase().replace(/\s+/g, '-')}`,
    name: destinationName,
    province: 'Zambia',
    tagline: `Explore stays, dining, transport & experiences in ${destinationName}`,
    description: `Curated accommodation, dining tables, reliable ground & air transport, and guided safari and cultural experiences across ${destinationName}.`,
    topHighlights: [
      `Top-rated stays and lodges in ${destinationName}`,
      `Verified transport transfers & 4x4 rentals`,
      `Guided tours, wildlife & cultural experiences`,
    ],
    imageUrl: '/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg',
    filterCityMatch: 'All Zambia',
  };

  const stays = ACCOMMODATION_DATABASE.filter(
    (p) =>
      matchesAliases(p.city, aliases) ||
      matchesAliases(p.address, aliases) ||
      p.destinationTags.some((t) => matchesAliases(t, aliases))
  ).slice(0, 18);

  const restaurants = RESTAURANTS_DATABASE.filter(
    (r) =>
      matchesAliases(r.city, aliases) ||
      matchesAliases(r.neighborhood, aliases) ||
      matchesAliases(r.address, aliases)
  ).slice(0, 15);

  const transport = TRANSPORT_PROVIDERS_DATABASE.filter(
    (t) =>
      matchesAliases(t.locationLabel, aliases) ||
      t.locations.some((loc) => matchesAliases(loc, aliases)) ||
      t.operatingLocationsList.some((loc) => matchesAliases(loc, aliases)) ||
      t.locations.includes('All Zambia')
  ).slice(0, 12);

  const thingsToDo = LOADED_ATTRACTIONS.filter(
    (a) =>
      matchesAliases(a.location, aliases) ||
      matchesAliases(a.name, aliases) ||
      matchesAliases(a.shortDescription, aliases)
  ).slice(0, 18);

  const popularAttractions = thingsToDo.filter(
    (a) =>
      a.isTravellersChoice ||
      a.attractionTypes.includes('Sights & Landmarks') ||
      a.attractionTypes.includes('Waterfalls') ||
      a.attractionTypes.includes('Museums') ||
      a.attractionTypes.includes('Historical Sites')
  );

  const curatedPoolMap = new Map<string, DiscoveryItem>();
  [
    ...THINGS_TO_DO_ATTRACTIONS,
    ...HIGH_OCTANE_COLLECTION,
    ...GREAT_OUTDOORS_COLLECTION,
    ...RESORTS_COLLECTION,
  ].forEach((item) => {
    if (
      matchesAliases(item.location, aliases) ||
      matchesAliases(item.title, aliases) ||
      matchesAliases(item.summary, aliases)
    ) {
      curatedPoolMap.set(item.id, item);
    }
  });

  const safariFromAttractions = thingsToDo
    .filter(
      (a) =>
        a.attractionTypes.includes('Nature & Parks') ||
        a.headerCategories.includes('Nature & Parks') ||
        a.headerCategories.includes('Tours & Adventure') ||
        a.categoryLabel.toLowerCase().includes('safari') ||
        a.categoryLabel.toLowerCase().includes('wildlife') ||
        a.categoryLabel.toLowerCase().includes('tour')
    )
    .map(topAttractionToDiscoveryItem);

  const safarisMap = new Map<string, DiscoveryItem>();
  Array.from(curatedPoolMap.values())
    .filter(
      (d) =>
        d.bookingCategory === 'wildlife' ||
        d.bookingCategory === 'tours-safaris' ||
        d.bookingCategory === 'adventure' ||
        d.category.toLowerCase().includes('safari') ||
        d.category.toLowerCase().includes('park')
    )
    .forEach((d) => safarisMap.set(d.id, d));
  safariFromAttractions.forEach((d) => {
    if (!safarisMap.has(d.id)) safarisMap.set(d.id, d);
  });

  const recommendedExperiences = Array.from(curatedPoolMap.values());

  return {
    destinationName: highlight.name,
    highlight,
    stays,
    restaurants,
    transport,
    thingsToDo,
    safarisWildlife: Array.from(safarisMap.values()).slice(0, 12),
    popularAttractions: (popularAttractions.length > 0
      ? popularAttractions
      : thingsToDo
    ).slice(0, 12),
    recommendedExperiences:
      recommendedExperiences.length > 0
        ? recommendedExperiences.slice(0, 12)
        : thingsToDo.slice(0, 8).map(topAttractionToDiscoveryItem),
  };
};
