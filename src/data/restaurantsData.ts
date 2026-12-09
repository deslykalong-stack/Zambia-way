import { Listing, ListingCity } from '../types/booking';

export type RestaurantPriceCategory = '$' | '$$–$$$' | '$$$$';

export type PriceTierOption = 'Cheap Eats' | 'Mid-range' | 'Fine Dining';

export type EstablishmentType =
  | 'Restaurants'
  | 'Quick Bites'
  | 'Coffee & Tea'
  | 'Bars & Pubs'
  | 'Bakeries'
  | 'Specialty Food Market'
  | 'Dessert';

export type MealType = 'Breakfast' | 'Brunch' | 'Lunch' | 'Dinner';

export type RestaurantCuisineFilter =
  | 'Fast Food'
  | 'Pizza'
  | 'African'
  | 'International'
  | 'Indian'
  | 'Bar'
  | 'Pub'
  | 'Café'
  | 'Seafood'
  | 'Steakhouse'
  | 'Italian'
  | 'Chinese'
  | 'Mexican'
  | 'Mediterranean'
  | 'European'
  | 'Asian'
  | 'Cajun & Creole'
  | 'Lebanese'
  | 'Moroccan'
  | 'Sushi'
  | 'Vegetarian'
  | 'Healthy Food'
  | 'Fusion'
  | 'Indigenous'
  | 'Barbecue';

export type CuisineOriginOption =
  | 'Zambian'
  | 'Chinese'
  | 'Italian'
  | 'French'
  | 'Ghanaian'
  | 'Nigerian'
  | 'Ethiopian'
  | 'South African'
  | 'Indian'
  | 'Japanese'
  | 'Korean'
  | 'Thai'
  | 'Vietnamese'
  | 'Lebanese'
  | 'Moroccan'
  | 'Egyptian'
  | 'Turkish'
  | 'Greek'
  | 'Spanish'
  | 'Portuguese'
  | 'Mexican'
  | 'Brazilian'
  | 'American'
  | 'British'
  | 'German'
  | 'Caribbean'
  | 'Mediterranean'
  | 'Other International Cuisines';

export type DishOption =
  | 'Steak Frites'
  | 'Chicken Dishes'
  | 'Salad'
  | 'Burger'
  | 'Burger and Fries'
  | 'Beef'
  | 'Sandwiches'
  | 'Fish'
  | 'Seafood'
  | 'Pizza'
  | 'Pasta'
  | 'Sushi'
  | 'Crocodile Dishes'
  | 'Local Zambian Dishes'
  | 'Desserts';

export type DietaryOption =
  | 'Vegetarian Friendly'
  | 'Vegan Options'
  | 'Gluten-Free Options'
  | 'Halal'
  | 'Dairy-Free Options'
  | 'Other Dietary Options';

export type GreatForOption =
  | 'Families with Children'
  | 'Couples'
  | 'Romantic Dining'
  | 'Business Meetings'
  | 'Special Occasions'
  | 'Groups'
  | 'Solo Dining'
  | 'Celebrations'
  | 'Fine Dining';

export type RestaurantFeatureOption =
  | 'Outdoor Seating'
  | 'Reservations'
  | 'Private Dining'
  | 'Live Music'
  | 'Full Bar'
  | 'Free Wi-Fi'
  | 'Waterfront Dining'
  | 'Scenic Views'
  | 'Buffet'
  | 'Takeout'
  | 'Delivery'
  | 'Parking'
  | 'Wheelchair Accessible';

export type RestaurantCollectionId =
  | 'top-restaurants'
  | 'fine-dining'
  | 'local-eats'
  | 'budget-friendly-bites';

export type RestaurantDestinationName =
  | 'Lusaka'
  | 'Livingstone'
  | 'Kitwe'
  | 'Ndola'
  | 'Kabwe'
  | 'Chingola'
  | 'Chipata'
  | 'Choma'
  | 'Solwezi'
  | 'Luanshya'
  | 'Mazabuka'
  | 'Mongu'
  | 'Mufulira'
  | 'Mkushi'
  | 'Monze'
  | 'Chilanga'
  | 'Chililabombwe'
  | 'Chirundu'
  | 'Kafue'
  | 'Kapiri Mposhi'
  | 'Mansa'
  | 'Chisamba'
  | 'Kasama'
  | 'Kazungula'
  | 'Mpongwe'
  | 'Mumbwa'
  | 'South Luangwa National Park'
  | 'Victoria Falls';

export type RestaurantCity = RestaurantDestinationName;

export interface RestaurantDestination {
  rank: number;
  name: RestaurantDestinationName;
  restaurantCount: number;
  countLabel: string;
  imageUrl: string;
  imageAlt: string;
  province: string;
}

export const ZAMBIA_RESTAURANT_DESTINATIONS: readonly RestaurantDestination[] = [
  {
    rank: 1,
    name: 'Lusaka',
    restaurantCount: 344,
    countLabel: 'See all 344 restaurants',
    imageUrl: '/src/assets/images/dining_lusaka_terrace_1795960069457.jpg',
    imageAlt: 'Lantern-lit courtyard dining terrace in Lusaka, Zambia',
    province: 'Lusaka Province',
  },
  {
    rank: 2,
    name: 'Livingstone',
    restaurantCount: 49,
    countLabel: 'See all 49 restaurants',
    imageUrl: '/src/assets/images/restaurants/elephant_cafe_deck.jpg',
    imageAlt: 'Riverside dining deck overlooking the Upper Zambezi in Livingstone, Zambia',
    province: 'Southern Province',
  },
  {
    rank: 3,
    name: 'Kitwe',
    restaurantCount: 36,
    countLabel: 'See all 36 restaurants',
    imageUrl: '/src/assets/images/kitwe_restaurant_dining_1796488115347.jpg',
    imageAlt: 'Copper-accented grill restaurant and dining room in Kitwe, Zambia',
    province: 'Copperbelt Province',
  },
  {
    rank: 4,
    name: 'Ndola',
    restaurantCount: 31,
    countLabel: 'See all 31 restaurants',
    imageUrl: '/src/assets/images/destinations/ndola_sq.jpg',
    imageAlt: 'Restaurant dining room in Ndola, Zambia',
    province: 'Copperbelt Province',
  },
  {
    rank: 5,
    name: 'Kabwe',
    restaurantCount: 10,
    countLabel: 'See all 10 restaurants',
    imageUrl: '/src/assets/images/mukuyu_big_tree_kabwe_1796146399498.jpg',
    imageAlt: 'Historic Mukuyu Big Tree landmark in Kabwe, Zambia',
    province: 'Central Province',
  },
  {
    rank: 6,
    name: 'Chingola',
    restaurantCount: 9,
    countLabel: 'See all 9 restaurants',
    imageUrl: '/src/assets/images/hotels/24_protea_chingola.jpg',
    imageAlt: 'Garden courtyard hospitality property in Chingola, Zambia',
    province: 'Copperbelt Province',
  },
  {
    rank: 7,
    name: 'Chipata',
    restaurantCount: 7,
    countLabel: 'See all 7 restaurants',
    imageUrl: '/src/assets/images/hotels/26_protea_chipata.jpg',
    imageAlt: 'Welcoming dining and hotel entrance in Chipata, Zambia',
    province: 'Eastern Province',
  },
  {
    rank: 8,
    name: 'Choma',
    restaurantCount: 6,
    countLabel: 'See all 6 restaurants',
    imageUrl: '/src/assets/images/hotels/p2_kozo_choma.jpg',
    imageAlt: 'Hospitality lodge grounds in Choma, Zambia',
    province: 'Southern Province',
  },
  {
    rank: 9,
    name: 'Solwezi',
    restaurantCount: 6,
    countLabel: 'See all 6 restaurants',
    imageUrl: '/src/assets/images/hotels/p2_kansanshi_hotel.jpg',
    imageAlt: 'Hospitality terrace and dining grounds in Solwezi, Zambia',
    province: 'North-Western Province',
  },
  {
    rank: 10,
    name: 'Luanshya',
    restaurantCount: 5,
    countLabel: 'See all 5 restaurants',
    imageUrl: '/src/assets/images/luanshya_garden_cafe_1796488116185.jpg',
    imageAlt: 'Shaded garden cafe and grill terrace in Luanshya, Zambia',
    province: 'Copperbelt Province',
  },
  {
    rank: 11,
    name: 'Mazabuka',
    restaurantCount: 5,
    countLabel: 'See all 5 restaurants',
    imageUrl: '/src/assets/images/mazabuka_country_bistro_1796488116238.jpg',
    imageAlt: 'Countryside bistro veranda overlooking farmland in Mazabuka, Zambia',
    province: 'Southern Province',
  },
  {
    rank: 12,
    name: 'Mongu',
    restaurantCount: 4,
    countLabel: 'See all 4 restaurants',
    imageUrl: '/src/assets/images/hotels/p2_country_lodge_mongu.webp',
    imageAlt: 'Lodge and dining grounds in Mongu, Western Zambia',
    province: 'Western Province',
  },
  {
    rank: 13,
    name: 'Mufulira',
    restaurantCount: 4,
    countLabel: 'See all 4 restaurants',
    imageUrl: '/src/assets/images/destinations/mufulira.jpg',
    imageAlt: 'Scenic dusk horizon at White Sands in Mufulira, Zambia',
    province: 'Copperbelt Province',
  },
  {
    rank: 14,
    name: 'Mkushi',
    restaurantCount: 3,
    countLabel: 'See all 3 restaurants',
    imageUrl: '/src/assets/images/mkushi_veranda_dining_1796488116301.jpg',
    imageAlt: 'Thatched lodge dining veranda overlooking dam water in Mkushi, Zambia',
    province: 'Central Province',
  },
  {
    rank: 15,
    name: 'Monze',
    restaurantCount: 3,
    countLabel: 'See all 3 restaurants',
    imageUrl: '/src/assets/images/monze_kitchen_terrace_1796488116953.jpg',
    imageAlt: 'Open-air courtyard kitchen and terrace in Monze, Zambia',
    province: 'Southern Province',
  },
  {
    rank: 16,
    name: 'Chilanga',
    restaurantCount: 2,
    countLabel: 'See all 2 restaurants',
    imageUrl: '/src/assets/images/hotels/54_sandys_creations.jpg',
    imageAlt: 'Garden lodge and dining destination in Chilanga, Zambia',
    province: 'Lusaka Province',
  },
  {
    rank: 17,
    name: 'Chililabombwe',
    restaurantCount: 2,
    countLabel: 'See all 2 restaurants',
    imageUrl: '/src/assets/images/chililabombwe_dining_courtyard_1796488116980.jpg',
    imageAlt: 'Courtyard restaurant terrace in Chililabombwe, Zambia',
    province: 'Copperbelt Province',
  },
  {
    rank: 18,
    name: 'Chirundu',
    restaurantCount: 2,
    countLabel: 'See all 2 restaurants',
    imageUrl: '/src/assets/images/hotels/p2_gwabi_river_lodge.webp',
    imageAlt: 'Riverside dining deck along the Zambezi in Chirundu, Zambia',
    province: 'Lusaka Province',
  },
  {
    rank: 19,
    name: 'Kafue',
    restaurantCount: 2,
    countLabel: 'See all 2 restaurants',
    imageUrl: '/src/assets/images/hotels/59_tiffanys_canyon_lodge.jpg',
    imageAlt: 'Canyon lodge and restaurant retreat near Kafue, Zambia',
    province: 'Lusaka Province',
  },
  {
    rank: 20,
    name: 'Kapiri Mposhi',
    restaurantCount: 2,
    countLabel: 'See all 2 restaurants',
    imageUrl: '/src/assets/images/destinations/kapiri_mposhi.jpg',
    imageAlt: 'New Kapiri Mposhi rail station and town hub in Central Zambia',
    province: 'Central Province',
  },
  {
    rank: 21,
    name: 'Mansa',
    restaurantCount: 2,
    countLabel: 'See all 2 restaurants',
    imageUrl: '/src/assets/images/destinations/mansa.jpg',
    imageAlt: 'Ntumbachushi Falls near Mansa in Luapula Province, Zambia',
    province: 'Luapula Province',
  },
  {
    rank: 22,
    name: 'Chisamba',
    restaurantCount: 1,
    countLabel: 'See 1 restaurant',
    imageUrl: '/src/assets/images/hotels/38_protea_lusaka_safari.jpg',
    imageAlt: 'Safari lodge grounds in Chisamba, Zambia',
    province: 'Central Province',
  },
  {
    rank: 23,
    name: 'Kasama',
    restaurantCount: 1,
    countLabel: 'See 1 restaurant',
    imageUrl: '/src/assets/images/urban_hotel_kasama_1796405013361.jpg',
    imageAlt: 'Urban hotel and dining venue in Kasama, Northern Zambia',
    province: 'Northern Province',
  },
  {
    rank: 24,
    name: 'Kazungula',
    restaurantCount: 1,
    countLabel: 'See 1 restaurant',
    imageUrl: '/src/assets/images/kazungula_ferry_bridge_1796146399164.jpg',
    imageAlt: 'Kazungula Bridge crossing the Zambezi River, Zambia',
    province: 'Southern Province',
  },
  {
    rank: 25,
    name: 'Mpongwe',
    restaurantCount: 1,
    countLabel: 'See 1 restaurant',
    imageUrl: '/src/assets/images/lake_kashiba_limestone_1796090965237.jpg',
    imageAlt: 'Lake Kashiba natural limestone lake in Mpongwe District, Zambia',
    province: 'Copperbelt Province',
  },
  {
    rank: 26,
    name: 'Mumbwa',
    restaurantCount: 1,
    countLabel: 'See 1 restaurant',
    imageUrl: '/src/assets/images/hotels/44_mopani_safari_lodge.jpg',
    imageAlt: 'Safari lodge gateway near Mumbwa and Kafue, Zambia',
    province: 'Central Province',
  },
  {
    rank: 27,
    name: 'South Luangwa National Park',
    restaurantCount: 1,
    countLabel: 'See 1 restaurant',
    imageUrl: '/src/assets/images/camp_south_luangwa_1795960068206.jpg',
    imageAlt: 'Riverfront safari camp dining setting in South Luangwa National Park, Zambia',
    province: 'Eastern Province',
  },
  {
    rank: 28,
    name: 'Victoria Falls',
    restaurantCount: 1,
    countLabel: 'See 1 restaurant',
    imageUrl: '/src/assets/images/restaurants/moonbow_main.jpg',
    imageAlt: 'Lantern-lit dining table overlooking Victoria Falls gorge, Zambia',
    province: 'Southern Province',
  },
];

export const ESTABLISHMENT_TYPES: readonly EstablishmentType[] = [
  'Restaurants',
  'Quick Bites',
  'Coffee & Tea',
  'Bars & Pubs',
  'Bakeries',
  'Specialty Food Market',
  'Dessert',
];

export const MEAL_TYPES: readonly MealType[] = [
  'Breakfast',
  'Brunch',
  'Lunch',
  'Dinner',
];

export const RESTAURANT_CUISINE_FILTERS: readonly RestaurantCuisineFilter[] = [
  'Fast Food',
  'Pizza',
  'African',
  'International',
  'Indian',
  'Bar',
  'Pub',
  'Café',
  'Seafood',
  'Steakhouse',
  'Italian',
  'Chinese',
  'Mexican',
  'Mediterranean',
  'European',
  'Asian',
  'Cajun & Creole',
  'Lebanese',
  'Moroccan',
  'Sushi',
  'Vegetarian',
  'Healthy Food',
  'Fusion',
  'Indigenous',
  'Barbecue',
];

export const CUISINE_ORIGIN_OPTIONS: readonly CuisineOriginOption[] = [
  'Zambian',
  'Chinese',
  'Italian',
  'French',
  'Ghanaian',
  'Nigerian',
  'Ethiopian',
  'South African',
  'Indian',
  'Japanese',
  'Korean',
  'Thai',
  'Vietnamese',
  'Lebanese',
  'Moroccan',
  'Egyptian',
  'Turkish',
  'Greek',
  'Spanish',
  'Portuguese',
  'Mexican',
  'Brazilian',
  'American',
  'British',
  'German',
  'Caribbean',
  'Mediterranean',
  'Other International Cuisines',
];

export const DISH_FILTERS: readonly DishOption[] = [
  'Steak Frites',
  'Chicken Dishes',
  'Salad',
  'Burger',
  'Burger and Fries',
  'Beef',
  'Sandwiches',
  'Fish',
  'Seafood',
  'Pizza',
  'Pasta',
  'Sushi',
  'Crocodile Dishes',
  'Local Zambian Dishes',
  'Desserts',
];

export const PRICE_TIER_FILTERS: readonly {
  tier: PriceTierOption;
  symbol: RestaurantPriceCategory;
  description: string;
}[] = [
  { tier: 'Cheap Eats', symbol: '$', description: 'Budget-friendly meals' },
  { tier: 'Mid-range', symbol: '$$–$$$', description: 'Mid-range dining' },
  { tier: 'Fine Dining', symbol: '$$$$', description: 'Special occasion & upscale' },
];

export const RESTAURANT_PRICE_FILTERS: readonly RestaurantPriceCategory[] = [
  '$',
  '$$–$$$',
  '$$$$',
];

export const DIETARY_OPTIONS: readonly DietaryOption[] = [
  'Vegetarian Friendly',
  'Vegan Options',
  'Gluten-Free Options',
  'Halal',
  'Dairy-Free Options',
  'Other Dietary Options',
];

export const GREAT_FOR_OPTIONS: readonly GreatForOption[] = [
  'Families with Children',
  'Couples',
  'Romantic Dining',
  'Business Meetings',
  'Special Occasions',
  'Groups',
  'Solo Dining',
  'Celebrations',
  'Fine Dining',
];

export const RESTAURANT_FEATURE_OPTIONS: readonly RestaurantFeatureOption[] = [
  'Outdoor Seating',
  'Reservations',
  'Private Dining',
  'Live Music',
  'Full Bar',
  'Free Wi-Fi',
  'Waterfront Dining',
  'Scenic Views',
  'Buffet',
  'Takeout',
  'Delivery',
  'Parking',
  'Wheelchair Accessible',
];

export interface DiningPackageOption {
  id: string;
  name: string;
  description: string;
  unitPrice: number;
}

export interface DailyHoursInterval {
  openMinutes: number; // minutes from 00:00 (0..1439)
  closeMinutes: number; // may exceed 1440 for past-midnight (e.g. 04:00 -> 1680)
}

export interface RestaurantSchedule {
  mode: 'clock' | 'scheduled' | '24h' | 'unverified' | 'closed';
  summary: string;
  /** Weekday schedule: 0 = Sunday ... 6 = Saturday */
  weeklyIntervals?: Record<number, DailyHoursInterval[]>;
  reservationNote?: string;
}

export interface RestaurantEntry {
  id: string;
  rank: number;
  name: string;
  city: RestaurantCity;
  address: string;
  neighborhood: string;
  rating: number | null;
  reviewCount: number | null;
  cuisineLabel: string;
  cuisines: RestaurantCuisineFilter[];
  /** Restaurant Type / Country of Cuisine — strictly separated from cuisine categories */
  cuisineOrigins: CuisineOriginOption[];
  establishmentTypes: EstablishmentType[];
  mealTypes: MealType[];
  dishes: DishOption[];
  priceCategory: RestaurantPriceCategory | null;
  priceTier: PriceTierOption | null;
  dietaryRestrictions: DietaryOption[];
  greatFor: GreatForOption[];
  features: RestaurantFeatureOption[];
  collectionIds: RestaurantCollectionId[];
  popularityScore: number;
  shortDescription: string;
  highlights: string[];
  featuredReview?: {
    author?: string;
    excerpt: string;
  };
  secondaryReviewExcerpt?: string;
  menuUrl?: string;
  contactPhone?: string;
  images: string[];
  photoCaptions?: string[];
  isIllustrativeVisual?: boolean;
  classificationNote?: string;
  isSponsored?: boolean;
  coordinates: {
    lat: number;
    lng: number;
  };
  schedule: RestaurantSchedule;
  timeSlots: string[];
  reservationRequired?: boolean;
  diningOptions: DiningPackageOption[];
}

export interface RestaurantOpenStatus {
  isOpen: boolean;
  statusType: 'open' | 'closed' | 'unverified' | 'permanently-closed';
  label: string;
  detail: string;
}

export const RESTAURANT_LOCATION_FILTERS: readonly RestaurantDestinationName[] =
  ZAMBIA_RESTAURANT_DESTINATIONS.map((d) => d.name);

export const RESTAURANTS_PAGE_SIZE = 30;

/**
 * Computes current open/closed status using Africa/Lusaka local time (UTC+2, no DST).
 * Never invents schedules when operating hours are unverified or permanently closed.
 */
export function getRestaurantOpenStatus(
  restaurant: RestaurantEntry,
  now: Date = new Date()
): RestaurantOpenStatus {
  const { schedule } = restaurant;

  if (schedule.mode === 'closed') {
    return {
      isOpen: false,
      statusType: 'permanently-closed',
      label: 'Closed',
      detail: schedule.summary,
    };
  }

  if (schedule.mode === 'unverified') {
    return {
      isOpen: false,
      statusType: 'unverified',
      label: 'Check venue hours',
      detail: schedule.summary,
    };
  }

  if (schedule.mode === '24h') {
    return {
      isOpen: true,
      statusType: 'open',
      label: 'Open now',
      detail: 'Open 24 hours',
    };
  }

  // Convert current instant to Africa/Lusaka local wall-clock time (UTC+2)
  const lusakaMs = now.getTime() + 2 * 60 * 60 * 1000;
  const lusakaDate = new Date(lusakaMs);
  const day = lusakaDate.getUTCDay(); // 0 = Sun ... 6 = Sat
  const prevDay = (day + 6) % 7;
  const currentMinutes =
    lusakaDate.getUTCHours() * 60 + lusakaDate.getUTCMinutes();

  const intervals = schedule.weeklyIntervals ?? {};
  const todaySlots = intervals[day] ?? [];
  const prevDaySlots = intervals[prevDay] ?? [];

  const isInsideToday = todaySlots.some(
    (slot) =>
      currentMinutes >= slot.openMinutes && currentMinutes < slot.closeMinutes
  );

  // Handle overnight venues (e.g., 09:00–04:00 next day) during 00:00–03:59
  const isInsideOvernight = prevDaySlots.some(
    (slot) =>
      slot.closeMinutes > 1440 &&
      currentMinutes < slot.closeMinutes - 1440
  );

  const isOpen = isInsideToday || isInsideOvernight;

  if (schedule.mode === 'scheduled') {
    return {
      isOpen,
      statusType: isOpen ? 'open' : 'closed',
      label: isOpen ? 'Open now' : 'Closed now',
      detail: schedule.reservationNote || schedule.summary,
    };
  }

  return {
    isOpen,
    statusType: isOpen ? 'open' : 'closed',
    label: isOpen ? 'Open now' : 'Closed now',
    detail: schedule.summary,
  };
}

const DAILY_INTERVAL = (openMin: number, closeMin: number): Record<number, DailyHoursInterval[]> => ({
  0: [{ openMinutes: openMin, closeMinutes: closeMin }],
  1: [{ openMinutes: openMin, closeMinutes: closeMin }],
  2: [{ openMinutes: openMin, closeMinutes: closeMin }],
  3: [{ openMinutes: openMin, closeMinutes: closeMin }],
  4: [{ openMinutes: openMin, closeMinutes: closeMin }],
  5: [{ openMinutes: openMin, closeMinutes: closeMin }],
  6: [{ openMinutes: openMin, closeMinutes: closeMin }],
});

/**
 * Complete Lusaka Restaurants directory (Listings 1–40 in exact order).
 */
export const LUSAKA_RESTAURANTS: RestaurantEntry[] = [
  {
    id: 'rest-botanica-lusaka',
    rank: 1,
    name: 'Botanica',
    city: 'Lusaka',
    address: 'Ciêla Resort & Spa, Bonanza Estate, Ngwerere Rd, Lusaka',
    neighborhood: 'Bonanza Estate · Ngwerere Rd',
    rating: 4.9,
    reviewCount: 147,
    cuisineLabel: 'African, International',
    cuisines: ['African', 'International', 'Healthy Food', 'Vegetarian'],
    cuisineOrigins: ['Zambian', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Dinner'],
    dishes: ['Salad', 'Beef', 'Fish', 'Local Zambian Dishes', 'Desserts'],
    priceCategory: '$$$$',
    priceTier: 'Fine Dining',
    dietaryRestrictions: [
      'Vegetarian Friendly',
      'Vegan Options',
      'Gluten-Free Options',
    ],
    greatFor: ['Couples', 'Romantic Dining', 'Special Occasions', 'Fine Dining'],
    features: ['Reservations', 'Private Dining', 'Full Bar', 'Scenic Views', 'Parking'],
    collectionIds: ['top-restaurants', 'fine-dining'],
    popularityScore: 98,
    shortDescription:
      'Elevated Zambian fine dining at Ciêla Resort showcasing baba ghanoush with impwa, smoked kandolo hummus, tomato butter, cassava lavash, sweetcorn brioche and artisan ciabatta.',
    highlights: [
      'Baba ghanoush with impwa & crisp cassava lavash',
      'Smoked kandolo hummus & cultured tomato butter',
      'Freshly baked sweetcorn brioche & sourdough ciabatta',
    ],
    featuredReview: {
      excerpt:
        'Standout modern Zambian tasting dishes with locally foraged ingredients and thoughtful table service.',
    },
    images: [
      '/src/assets/images/restaurants/botanica_sq.jpg',
      '/src/assets/images/restaurants/botanica_main.jpg',
    ],
    coordinates: { lat: -15.2797, lng: 28.3136 },
    schedule: {
      mode: 'clock',
      summary: 'Tue–Thu 18:00–21:00 · Fri–Sun 18:00–22:00 · Mon Closed',
      weeklyIntervals: {
        0: [{ openMinutes: 18 * 60, closeMinutes: 22 * 60 }],
        1: [],
        2: [{ openMinutes: 18 * 60, closeMinutes: 21 * 60 }],
        3: [{ openMinutes: 18 * 60, closeMinutes: 21 * 60 }],
        4: [{ openMinutes: 18 * 60, closeMinutes: 21 * 60 }],
        5: [{ openMinutes: 18 * 60, closeMinutes: 22 * 60 }],
        6: [{ openMinutes: 18 * 60, closeMinutes: 22 * 60 }],
      },
    },
    timeSlots: ['18:00', '19:00', '20:00', '20:45'],
    diningOptions: [
      {
        id: 'botanica-tasting',
        name: 'Botanica Fine Dining Dinner Estimate',
        description:
          'Estimated per-guest dinner allocation (artisan breads, starter & main)',
        unitPrice: 75,
      },
      {
        id: 'botanica-hold',
        name: 'Evening Table Reservation Hold',
        description: 'Reserve a table at Ciêla Resort; order à la carte at the venue',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-chuma-grill-lusaka',
    rank: 2,
    name: 'Chuma Grill & Bar',
    city: 'Lusaka',
    address: 'Radisson Blu Hotel, 19029 Great East Rd, Lusaka',
    neighborhood: 'Great East Rd · Radisson Blu',
    rating: 4.6,
    reviewCount: 245,
    cuisineLabel: 'African, Bar',
    cuisines: ['African', 'Bar', 'Seafood', 'Steakhouse', 'International'],
    cuisineOrigins: ['Zambian', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Bars & Pubs'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Seafood', 'Fish', 'Beef', 'Steak Frites', 'Chicken Dishes', 'Local Zambian Dishes'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: [],
    greatFor: ['Business Meetings', 'Families with Children', 'Groups', 'Celebrations'],
    features: ['Outdoor Seating', 'Reservations', 'Full Bar', 'Live Music', 'Free Wi-Fi', 'Parking'],
    collectionIds: ['top-restaurants', 'budget-friendly-bites'],
    popularityScore: 96,
    shortDescription:
      'Warm hotel grill and bar known for flame-charred peri-peri crayfish, crisp skin-fried tilapia, pepper steak with chips, and lively evening music.',
    highlights: [
      'Chargrilled peri-peri crayfish & crisp skin-fried tilapia',
      'Signature pepper steak served with hand-cut chips',
      'Full-service cocktail bar & live music evenings',
    ],
    featuredReview: {
      excerpt:
        'Chargrilled peri-peri crayfish, crisp skin-fried tilapia and pepper steak in a welcoming Radisson Blu atmosphere.',
    },
    images: ['/src/assets/images/chuma_grill_bar_1796475620780.jpg'],
    coordinates: { lat: -15.3917, lng: 28.3216 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 06:00–22:30',
      weeklyIntervals: DAILY_INTERVAL(6 * 60, 22 * 60 + 30),
    },
    timeSlots: ['12:30', '18:00', '19:30', '21:00'],
    diningOptions: [
      {
        id: 'chuma-grill-dinner',
        name: 'Grill & Seafood Dinner Estimate',
        description: 'Estimated per-guest seafood or steak dinner + beverage',
        unitPrice: 36,
      },
      {
        id: 'chuma-hold',
        name: 'Table Reservation Hold',
        description: 'Confirm seating for breakfast, lunch, or dinner; pay at venue',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-marlin-lusaka',
    rank: 3,
    name: 'Marlin Restaurant',
    city: 'Lusaka',
    address: 'The Lusaka Club, Los Angeles Blvd, Longacres, Lusaka',
    neighborhood: 'Longacres · The Lusaka Club',
    rating: 4.2,
    reviewCount: 590,
    cuisineLabel: 'Cajun & Creole, Steakhouse',
    cuisines: ['Cajun & Creole', 'Steakhouse', 'International'],
    cuisineOrigins: ['American', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Beef', 'Steak Frites', 'Seafood', 'Fish'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: [],
    greatFor: ['Business Meetings', 'Couples', 'Special Occasions', 'Groups'],
    features: ['Reservations', 'Full Bar', 'Parking'],
    collectionIds: ['top-restaurants', 'budget-friendly-bites'],
    popularityScore: 95,
    shortDescription:
      'Longacres heritage dining room inside The Lusaka Club, celebrated across Lusaka for its classic seared pepper steak and timeless club hospitality.',
    highlights: [
      'Famous seared pepper steak with crushed black peppercorn sauce',
      'Classic Cajun & Creole grill specialties',
      'Historic Longacres dining room at The Lusaka Club',
    ],
    featuredReview: {
      excerpt:
        'A Lusaka institution inside The Lusaka Club—the classic pepper steak remains an enduring favourite.',
    },
    images: ['/src/assets/images/marlin_restaurant_1796475620528.jpg'],
    coordinates: { lat: -15.4114, lng: 28.3016 },
    schedule: {
      mode: 'clock',
      summary: 'Mon–Sat 12:00–14:30 & 18:30–22:30 · Sun Closed',
      weeklyIntervals: {
        0: [],
        1: [
          { openMinutes: 12 * 60, closeMinutes: 14 * 60 + 30 },
          { openMinutes: 18 * 60 + 30, closeMinutes: 22 * 60 + 30 },
        ],
        2: [
          { openMinutes: 12 * 60, closeMinutes: 14 * 60 + 30 },
          { openMinutes: 18 * 60 + 30, closeMinutes: 22 * 60 + 30 },
        ],
        3: [
          { openMinutes: 12 * 60, closeMinutes: 14 * 60 + 30 },
          { openMinutes: 18 * 60 + 30, closeMinutes: 22 * 60 + 30 },
        ],
        4: [
          { openMinutes: 12 * 60, closeMinutes: 14 * 60 + 30 },
          { openMinutes: 18 * 60 + 30, closeMinutes: 22 * 60 + 30 },
        ],
        5: [
          { openMinutes: 12 * 60, closeMinutes: 14 * 60 + 30 },
          { openMinutes: 18 * 60 + 30, closeMinutes: 22 * 60 + 30 },
        ],
        6: [
          { openMinutes: 12 * 60, closeMinutes: 14 * 60 + 30 },
          { openMinutes: 18 * 60 + 30, closeMinutes: 22 * 60 + 30 },
        ],
      },
    },
    timeSlots: ['12:30', '13:30', '19:00', '20:30'],
    diningOptions: [
      {
        id: 'marlin-pepper-steak',
        name: 'Classic Steakhouse Dinner Estimate',
        description: 'Estimated per-guest steak main, side dish & beverage',
        unitPrice: 34,
      },
      {
        id: 'marlin-hold',
        name: 'Lunch or Dinner Table Hold',
        description: 'Request club dining seating; settle bill directly on site',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-cubana-arcades-lusaka',
    rank: 4,
    name: 'Cubaña Arcades Mall',
    city: 'Lusaka',
    address: 'Arcades Shopping Mall, Great East Rd, Lusaka',
    neighborhood: 'Arcades Shopping Mall · Great East Rd',
    rating: 5.0,
    reviewCount: 33,
    cuisineLabel: 'International, Bar',
    cuisines: ['International', 'Bar', 'Steakhouse'],
    cuisineOrigins: ['South African', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Bars & Pubs'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Beef', 'Burger and Fries', 'Chicken Dishes', 'Salad'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: [],
    greatFor: ['Groups', 'Celebrations', 'Couples'],
    features: ['Outdoor Seating', 'Full Bar', 'Live Music', 'Parking', 'Takeout'],
    collectionIds: ['top-restaurants', 'budget-friendly-bites'],
    popularityScore: 93,
    shortDescription:
      'High-energy café-lounge and grill in Arcades serving flame-grilled pork chops with fries, fresh salad or creamy spinach alongside cocktails, live DJs and nightlife.',
    highlights: [
      'Grilled pork chops with crisp fries, salad or creamy spinach',
      'Handcrafted cocktails & vibrant evening lounge energy',
      'Live DJs & late-night dining until 04:00',
    ],
    featuredReview: {
      excerpt:
        'Lively Arcades lounge with flame-grilled chops, fresh sides, cocktails and late-night music.',
    },
    images: ['/src/assets/images/cubana_arcades_mall_1796475621587.jpg'],
    coordinates: { lat: -15.3905, lng: 28.3167 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 09:00–04:00',
      weeklyIntervals: DAILY_INTERVAL(9 * 60, 28 * 60),
    },
    timeSlots: ['13:00', '19:00', '21:30', '23:00'],
    diningOptions: [
      {
        id: 'cubana-grill-cocktail',
        name: 'Grill & Cocktail Lounge Estimate',
        description: 'Estimated per-guest grill entrée + signature cocktail',
        unitPrice: 30,
      },
      {
        id: 'cubana-hold',
        name: 'Lounge Table Reservation Hold',
        description: 'Reserve dinner or nightlife seating at Arcades Mall',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-latitude15-lusaka',
    rank: 5,
    name: 'Latitude 15 Degrees Restaurant',
    city: 'Lusaka',
    address: '35F Leopards Ln, Kabulonga, Lusaka',
    neighborhood: 'Kabulonga · 35F Leopards Ln',
    rating: 4.1,
    reviewCount: 303,
    cuisineLabel: 'Bar, International',
    cuisines: ['Bar', 'International', 'Café', 'Healthy Food'],
    cuisineOrigins: ['Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Bars & Pubs'],
    mealTypes: ['Breakfast', 'Brunch', 'Lunch', 'Dinner'],
    dishes: ['Salad', 'Beef', 'Fish', 'Sandwiches', 'Desserts'],
    priceCategory: null,
    priceTier: 'Fine Dining',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Business Meetings', 'Couples', 'Fine Dining', 'Special Occasions'],
    features: ['Outdoor Seating', 'Reservations', 'Full Bar', 'Free Wi-Fi', 'Parking'],
    collectionIds: ['top-restaurants', 'fine-dining'],
    popularityScore: 94,
    shortDescription:
      'Boutique Kabulonga hotel restaurant and garden bar offering mozzarella and Parma ham salad with basil pesto and chilli oil alongside signature mojitos and craft cocktails.',
    highlights: [
      'Mozzarella & Parma ham salad with basil pesto & chilli oil',
      'Signature mint mojitos & botanical garden cocktails',
      '24-hour dining room & shaded Kabulonga courtyard bar',
    ],
    featuredReview: {
      excerpt:
        'Stylish Kabulonga setting with courtyard dining, fresh salads and well-crafted mint mojitos.',
    },
    images: ['/src/assets/images/latitude_15_dining_1796475622834.jpg'],
    coordinates: { lat: -15.4366, lng: 28.3489 },
    schedule: {
      mode: '24h',
      summary: 'Daily · Open 24 hours',
    },
    timeSlots: ['09:00', '13:00', '19:00', '21:30'],
    diningOptions: [
      {
        id: 'latitude15-hold',
        name: 'Table & Bar Seating Request',
        description:
          'Price category not listed; reserve courtyard or dining room seating and settle at venue',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-bees-knees-lusaka',
    rank: 6,
    name: "The Bee's Knees Bar & Grill",
    city: 'Lusaka',
    address: 'Plot 5228 Nsumbu Rd, Woodlands, Lusaka',
    neighborhood: 'Woodlands · Nsumbu Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Bar, Pub, Grill',
    cuisines: ['Bar', 'Pub', 'Steakhouse', 'Fast Food'],
    cuisineOrigins: ['Zambian', 'South African', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Bars & Pubs'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Burger', 'Burger and Fries', 'Beef', 'Chicken Dishes', 'Steak Frites'],
    priceCategory: '$',
    priceTier: 'Cheap Eats',
    dietaryRestrictions: [],
    greatFor: ['Groups', 'Solo Dining', 'Families with Children'],
    features: ['Outdoor Seating', 'Full Bar', 'Takeout', 'Parking'],
    collectionIds: ['local-eats', 'budget-friendly-bites'],
    popularityScore: 86,
    shortDescription:
      'Friendly Woodlands neighborhood pub and charcoal grill pouring cold local beers alongside grilled burgers, ribs, peri-peri wings and hearty bar plates.',
    highlights: [
      'Charcoal-grilled burgers, T-bone cuts & spicy chicken wings',
      'Relaxed Woodlands garden pub & terrace',
      'Popular after-work hangout with live sports screens',
    ],
    images: ['/src/assets/images/bees_knees_grill_lusaka_1796489843567.jpg'],
    coordinates: { lat: -15.4412, lng: 28.3296 },
    schedule: {
      mode: 'unverified',
      summary: 'Hours not publicly verified · Call venue to confirm',
    },
    timeSlots: ['12:30', '18:00', '19:30', '21:00'],
    diningOptions: [
      {
        id: 'bees-knees-hold',
        name: 'Pub & Grill Table Hold',
        description: 'Reserve outdoor terrace or bar seating; settle bill at venue',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-bojangles-lusaka',
    rank: 7,
    name: "Bo'jangles – Taste The Jazz",
    city: 'Lusaka',
    address: '72A Reedbuck Rd, Kabulonga, Lusaka',
    neighborhood: 'Kabulonga · 72A Reedbuck Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Pizza, Indian, Steakhouse',
    cuisines: ['Pizza', 'Indian', 'Steakhouse', 'Bar', 'International'],
    cuisineOrigins: ['Indian', 'Italian', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Bars & Pubs'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Pizza', 'Chicken Dishes', 'Beef', 'Steak Frites'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Couples', 'Groups', 'Celebrations'],
    features: ['Outdoor Seating', 'Live Music', 'Full Bar', 'Reservations', 'Parking', 'Takeout'],
    collectionIds: ['budget-friendly-bites', 'top-restaurants'],
    popularityScore: 89,
    shortDescription:
      "Kabulonga jazz restaurant and lounge combining live evening jazz nights with a multi-kitchen menu of wood-fired pizzas, butter chicken, grilled steaks and bar cocktails.",
    highlights: [
      'Live jazz nights & intimate Kabulonga stage seating',
      'Wood-fired thin-crust pizzas & classic butter chicken',
      'Chargrilled steaks & signature evening cocktails',
    ],
    menuUrl: 'https://bojangleslsk.com/',
    images: [
      '/src/assets/images/restaurants/lusaka/bojangles_1.jpg',
      '/src/assets/images/restaurants/lusaka/bojangles_2.jpg',
    ],
    coordinates: { lat: -15.4328, lng: 28.3425 },
    schedule: {
      mode: 'unverified',
      summary: 'Evening jazz & dining · Confirm daily opening times via bojangleslsk.com',
    },
    timeSlots: ['13:00', '18:30', '20:00', '21:15'],
    diningOptions: [
      {
        id: 'bojangles-hold',
        name: 'Jazz Dining Table Request',
        description: 'Book dinner seating for live music nights; order à la carte',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-mint-lounge-lusaka',
    rank: 8,
    name: 'Mint Lounge',
    city: 'Lusaka',
    address: '9620/2 Central St, Jesmondine / Chudleigh Rd, Lusaka',
    neighborhood: 'Central St · Lusaka',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Café, Healthy Food, International',
    cuisines: ['Café', 'Healthy Food', 'Vegetarian', 'International'],
    cuisineOrigins: ['Zambian', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Coffee & Tea', 'Quick Bites'],
    mealTypes: ['Breakfast', 'Brunch', 'Lunch'],
    dishes: ['Salad', 'Sandwiches', 'Chicken Dishes', 'Desserts'],
    priceCategory: '$',
    priceTier: 'Cheap Eats',
    dietaryRestrictions: [
      'Vegetarian Friendly',
      'Vegan Options',
      'Gluten-Free Options',
      'Dairy-Free Options',
    ],
    greatFor: ['Families with Children', 'Solo Dining', 'Business Meetings'],
    features: ['Outdoor Seating', 'Free Wi-Fi', 'Takeout', 'Parking'],
    collectionIds: ['budget-friendly-bites'],
    popularityScore: 88,
    shortDescription:
      'Wholesome daytime café and garden eatery celebrated for vibrant harvest salads, all-day breakfasts, fresh smoothies, wraps and artisan coffee.',
    highlights: [
      'Fresh farm-to-bowl salads, sourdough toasties & smoothies',
      'Vegan- & gluten-friendly wholesome breakfast plates',
      'Airy garden seating & specialty barista coffee',
    ],
    menuUrl: 'https://mintzambia.com/',
    images: [
      '/src/assets/images/restaurants/lusaka/mint_lounge_1.jpg',
      '/src/assets/images/restaurants/lusaka/mint_lounge_2.jpg',
    ],
    coordinates: { lat: -15.3834, lng: 28.3484 },
    schedule: {
      mode: 'unverified',
      summary: 'Daytime café service · Confirm hours on mintzambia.com',
    },
    timeSlots: ['08:30', '10:30', '12:30', '14:30'],
    diningOptions: [
      {
        id: 'mint-hold',
        name: 'Café Table Hold',
        description: 'Reserve breakfast or lunch seating at Mint Lounge',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-three-trees-lusaka',
    rank: 9,
    name: '3 Trees',
    city: 'Lusaka',
    address: '12A Nkanchibaya Rd, Rhodes Park, Lusaka',
    neighborhood: 'Rhodes Park · Nkanchibaya Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Café, Steakhouse, Seafood',
    cuisines: ['Café', 'Steakhouse', 'Seafood', 'International'],
    cuisineOrigins: ['Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Coffee & Tea'],
    mealTypes: ['Breakfast', 'Brunch', 'Lunch', 'Dinner'],
    dishes: ['Beef', 'Seafood', 'Salad', 'Burger and Fries', 'Sandwiches'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: [],
    greatFor: ['Business Meetings', 'Couples', 'Families with Children', 'Groups'],
    features: ['Outdoor Seating', 'Reservations', 'Full Bar', 'Free Wi-Fi', 'Parking'],
    collectionIds: ['budget-friendly-bites', 'top-restaurants'],
    popularityScore: 87,
    shortDescription:
      'Leafy Rhodes Park garden restaurant serving hearty breakfasts, grilled steaks, seafood, salads and drinks beneath mature indigenous trees.',
    highlights: [
      'Tranquil shaded Rhodes Park courtyard dining',
      'All-day menu from morning breakfast to grilled steaks & seafood',
      'Popular midday hub for Rhodes Park business lunches',
    ],
    images: ['/src/assets/images/three_trees_cafe_lusaka_1796489843555.jpg'],
    coordinates: { lat: -15.4059, lng: 28.3075 },
    schedule: {
      mode: 'unverified',
      summary: 'Hours not publicly verified · Call venue to confirm',
    },
    timeSlots: ['09:00', '12:30', '18:30', '20:00'],
    diningOptions: [
      {
        id: 'three-trees-hold',
        name: 'Garden Table Reservation Hold',
        description: 'Reserve indoor or courtyard table in Rhodes Park',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-royal-dil-lusaka',
    rank: 10,
    name: 'The Royal Dil',
    city: 'Lusaka',
    address: 'Plot 5228 Lake Rd, Kabulonga, Lusaka',
    neighborhood: 'Kabulonga · Lake Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Indian, Asian, Vegetarian',
    cuisines: ['Indian', 'Asian', 'Vegetarian'],
    cuisineOrigins: ['Indian'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Chicken Dishes', 'Fish', 'Seafood', 'Salad'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly', 'Vegan Options', 'Halal'],
    greatFor: ['Families with Children', 'Groups', 'Celebrations', 'Business Meetings'],
    features: ['Outdoor Seating', 'Reservations', 'Full Bar', 'Takeout', 'Delivery', 'Parking'],
    collectionIds: ['budget-friendly-bites', 'top-restaurants'],
    popularityScore: 91,
    shortDescription:
      'Renowned Kabulonga Indian restaurant praised for slow-simmered butter chicken, tandoori platters, garlic naan and extensive vegetarian curries.',
    highlights: [
      'Signature butter chicken, mutton rogan josh & fresh tandoori naan',
      'Wide selection of paneer & plant-based Indian curries',
      'Garden & indoor dining room on Lake Rd',
    ],
    images: ['/src/assets/images/restaurants/lusaka/royal_dil.jpg'],
    coordinates: { lat: -15.4305, lng: 28.3401 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 12:00–22:30',
      weeklyIntervals: DAILY_INTERVAL(12 * 60, 22 * 60 + 30),
    },
    timeSlots: ['12:30', '18:30', '19:30', '20:45'],
    diningOptions: [
      {
        id: 'royal-dil-hold',
        name: 'Dining Room Table Hold',
        description: 'Reserve lunch or dinner seating; pay à la carte at restaurant',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-cantina-lusaka',
    rank: 11,
    name: 'Cantina',
    city: 'Lusaka',
    address: '8818 Off Lake Rd, Kabulonga, Lusaka',
    neighborhood: 'Kabulonga · Off Lake Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Mexican, Bar',
    cuisines: ['Mexican', 'Bar'],
    cuisineOrigins: ['Mexican'],
    establishmentTypes: ['Restaurants', 'Bars & Pubs'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Chicken Dishes', 'Beef', 'Salad', 'Desserts'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Groups', 'Couples', 'Celebrations'],
    features: ['Outdoor Seating', 'Full Bar', 'Reservations', 'Takeout', 'Parking'],
    collectionIds: ['top-restaurants'],
    popularityScore: 90,
    shortDescription:
      'Colourful Mexican cantina and courtyard bar serving fresh street tacos, loaded nachos, sizzling fajitas, frozen margaritas and tequila flights.',
    highlights: [
      'Soft-shell beef & chicken tacos, nachos & sizzling fajitas',
      'Fresh house-shaken margaritas & tequila bar',
      'Open-air Kabulonga courtyard setting',
    ],
    menuUrl: 'https://cantinalsk.com/',
    images: ['/src/assets/images/restaurants/lusaka/cantina.jpg'],
    coordinates: { lat: -15.4319, lng: 28.3448 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 09:00–23:00',
      weeklyIntervals: DAILY_INTERVAL(9 * 60, 23 * 60),
    },
    timeSlots: ['13:00', '18:30', '20:00', '21:15'],
    diningOptions: [
      {
        id: 'cantina-hold',
        name: 'Cantina Courtyard Table Hold',
        description: 'Reserve courtyard or bar seating; settle bill on site',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-prime-joint-lusaka',
    rank: 12,
    name: 'Prime Joint',
    city: 'Lusaka',
    address: 'EastPark Mall, Great East Rd, Lusaka',
    neighborhood: 'EastPark Mall · Great East Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Steakhouse, Sushi, International',
    cuisines: ['Steakhouse', 'Sushi', 'Seafood', 'International'],
    cuisineOrigins: ['Zambian', 'Japanese'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Sushi', 'Beef', 'Steak Frites', 'Seafood', 'Burger and Fries'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: [],
    greatFor: ['Business Meetings', 'Couples', 'Groups', 'Celebrations'],
    features: ['Reservations', 'Full Bar', 'Takeout', 'Parking', 'Wheelchair Accessible'],
    collectionIds: ['top-restaurants'],
    popularityScore: 88,
    shortDescription:
      'Contemporary EastPark Mall grill pairing aged Zambian prime beef cuts and gourmet burgers with a live sushi bar and curated wine list.',
    highlights: [
      'Prime Zambian ribeye & sirloin grilled to order',
      'Fresh sushi platters, salmon nigiri & signature rolls',
      'Modern EastPark Mall dining room',
    ],
    menuUrl: 'https://primejointzm.com/',
    images: [
      '/src/assets/images/restaurants/lusaka/prime_joint_1.jpg',
      '/src/assets/images/restaurants/lusaka/prime_joint_2.jpg',
    ],
    coordinates: { lat: -15.3941, lng: 28.3283 },
    schedule: {
      mode: 'clock',
      summary: 'Wed–Sat 11:00–22:00 · Sun 11:00–17:00 · Mon–Tue Closed',
      weeklyIntervals: {
        0: [{ openMinutes: 11 * 60, closeMinutes: 17 * 60 }],
        1: [],
        2: [],
        3: [{ openMinutes: 11 * 60, closeMinutes: 22 * 60 }],
        4: [{ openMinutes: 11 * 60, closeMinutes: 22 * 60 }],
        5: [{ openMinutes: 11 * 60, closeMinutes: 22 * 60 }],
        6: [{ openMinutes: 11 * 60, closeMinutes: 22 * 60 }],
      },
    },
    timeSlots: ['12:30', '14:00', '18:30', '20:00'],
    diningOptions: [
      {
        id: 'prime-joint-hold',
        name: 'Steakhouse & Sushi Table Hold',
        description: 'Reserve a table at EastPark Mall; pay directly at venue',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-musuku-lusaka',
    rank: 13,
    name: 'Musuku Restaurant',
    city: 'Lusaka',
    address: 'Southern Sun Ridgeway, Church Rd, Lusaka',
    neighborhood: 'Ridgeway · Church Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'International, African',
    cuisines: ['International', 'African', 'Seafood', 'Steakhouse'],
    cuisineOrigins: ['Zambian', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Beef', 'Fish', 'Chicken Dishes', 'Salad', 'Local Zambian Dishes', 'Desserts'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Business Meetings', 'Families with Children', 'Solo Dining'],
    features: ['Outdoor Seating', 'Buffet', 'Reservations', 'Full Bar', 'Free Wi-Fi', 'Parking'],
    collectionIds: ['top-restaurants'],
    popularityScore: 84,
    shortDescription:
      'All-day hotel restaurant inside Southern Sun Ridgeway overlooking lush poolside gardens, offering generous breakfast buffets, à la carte lunches and Zambian-international dinners.',
    highlights: [
      'Poolside courtyard terrace at Southern Sun Ridgeway',
      'Full hotel breakfast buffet & evening grill menu',
      'Attentive business-friendly dining service',
    ],
    menuUrl: 'https://www.southernsun.com/southern-sun-ridgeway',
    images: ['/src/assets/images/hotels/09_southern_sun_ridgeway.jpg'],
    coordinates: { lat: -15.4173, lng: 28.2991 },
    schedule: {
      mode: 'unverified',
      summary: 'Breakfast, lunch & dinner service · Confirm daily hours at Southern Sun',
    },
    timeSlots: ['08:00', '12:30', '18:30', '20:00'],
    diningOptions: [
      {
        id: 'musuku-hold',
        name: 'Southern Sun Dining Hold',
        description: 'Request terrace or dining room seating at Church Rd',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-flame-zambia-lusaka',
    rank: 14,
    name: 'Flame Zambia',
    city: 'Lusaka',
    address: 'EastPark Mall, Great East Rd, Lusaka',
    neighborhood: 'EastPark Mall · Great East Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Steakhouse, Seafood, Indian, Fusion',
    cuisines: ['Steakhouse', 'Seafood', 'Indian', 'Fusion', 'Bar', 'Sushi'],
    cuisineOrigins: ['Indian', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Bars & Pubs'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Steak Frites', 'Beef', 'Seafood', 'Chicken Dishes', 'Sushi'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Halal'],
    greatFor: ['Groups', 'Celebrations', 'Couples', 'Business Meetings'],
    features: ['Outdoor Seating', 'Full Bar', 'Live Music', 'Reservations', 'Parking'],
    collectionIds: ['top-restaurants'],
    popularityScore: 87,
    shortDescription:
      'Upscale EastPark Mall flame-grill, seafood & tandoori fusion dining room and lounge with weekend DJs, curated cocktails and terrace seating.',
    highlights: [
      'Flame-grilled steaks, prawns & Indian tandoori platters',
      'Cocktail bar with terrace & live evening entertainment',
      'Private event & group celebration seating',
    ],
    menuUrl: 'https://flame.co.zm/',
    images: [
      '/src/assets/images/restaurants/lusaka/flame_1.jpg',
      '/src/assets/images/restaurants/lusaka/flame_2.jpg',
    ],
    coordinates: { lat: -15.3946, lng: 28.3277 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 11:00–23:00',
      weeklyIntervals: DAILY_INTERVAL(11 * 60, 23 * 60),
    },
    timeSlots: ['12:30', '18:30', '20:00', '21:15'],
    diningOptions: [
      {
        id: 'flame-hold',
        name: 'Flame Terrace or Lounge Hold',
        description: 'Reserve lunch or evening grill seating at EastPark Mall',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-grandaddys-shoka-nyama-lusaka',
    rank: 15,
    name: "Grandaddy's Shoka Nyama",
    city: 'Lusaka',
    address: 'Plot 36224 Kafue Rd, Chawama / Lilayi area, Lusaka',
    neighborhood: 'Kafue Rd · Lusaka',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'African, Steakhouse, Bar',
    cuisines: ['African', 'Steakhouse', 'Bar'],
    cuisineOrigins: ['Zambian'],
    establishmentTypes: ['Restaurants', 'Bars & Pubs'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Beef', 'Chicken Dishes', 'Local Zambian Dishes', 'Fish'],
    priceCategory: '$',
    priceTier: 'Cheap Eats',
    dietaryRestrictions: [],
    greatFor: ['Groups', 'Celebrations', 'Families with Children'],
    features: ['Outdoor Seating', 'Full Bar', 'Live Music', 'Takeout', 'Parking'],
    collectionIds: ['local-eats'],
    popularityScore: 83,
    shortDescription:
      'Open-air Zambian shoka nyama grill serving charcoal-roasted T-bone, beef cuts and village chicken paired with hot nshima, chibwabwa and cold drinks.',
    highlights: [
      'Traditional Zambian shoka nyama charcoal-roasted meats',
      'Served with fresh nshima, relish greens & kapenta',
      'Lively outdoor social courtyard atmosphere',
    ],
    images: ['/src/assets/images/restaurants/lusaka/grandaddys_grill.jpg'],
    coordinates: { lat: -15.4694, lng: 28.2825 },
    schedule: {
      mode: 'unverified',
      summary: 'Hours not publicly verified · Confirm opening times locally',
    },
    timeSlots: ['12:30', '16:00', '18:30', '20:00'],
    diningOptions: [
      {
        id: 'grandaddys-hold',
        name: 'Shoka Nyama Table Hold',
        description: 'Reserve outdoor grill seating; order meats by cut on site',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-dil-lusaka',
    rank: 16,
    name: 'Dil Restaurant',
    city: 'Lusaka',
    address: 'Acacia Park, 22768 Thabo Mbeki Rd, Mass Media, Lusaka',
    neighborhood: 'Mass Media · Acacia Park',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Indian, Asian, Vegetarian',
    cuisines: ['Indian', 'Asian', 'Vegetarian'],
    cuisineOrigins: ['Indian'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Chicken Dishes', 'Fish', 'Seafood', 'Salad'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly', 'Vegan Options', 'Halal'],
    greatFor: ['Families with Children', 'Business Meetings', 'Groups'],
    features: ['Outdoor Seating', 'Reservations', 'Full Bar', 'Takeout', 'Delivery', 'Parking'],
    collectionIds: ['top-restaurants'],
    popularityScore: 89,
    shortDescription:
      'Acacia Park sibling to The Royal Dil offering aromatic North Indian biryanis, charcoal tandoori kebabs, rich masala gravies and freshly baked breads.',
    highlights: [
      'Fragrant Hyderabadi biryani & clay-oven tandoori kebabs',
      'Comprehensive vegetarian, vegan & halal menu choices',
      'Polished dining room inside Acacia Park',
    ],
    menuUrl: 'https://astroholdings.co.zm/',
    images: ['/src/assets/images/restaurants/lusaka/dil_restaurant.jpg'],
    coordinates: { lat: -15.3976, lng: 28.3292 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 12:00–22:00',
      weeklyIntervals: DAILY_INTERVAL(12 * 60, 22 * 60),
    },
    timeSlots: ['12:30', '18:30', '19:45', '21:00'],
    diningOptions: [
      {
        id: 'dil-hold',
        name: 'Acacia Park Table Hold',
        description: 'Book lunch or dinner table; pay à la carte at the venue',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-harrys-grill-lusaka',
    rank: 17,
    name: "Harry's Grill",
    city: 'Lusaka',
    address: "Sandy's Creations Resort, Kafue Rd, Chilanga / Lusaka South",
    neighborhood: "Kafue Rd · Sandy's Creations",
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Steakhouse, International, Bar',
    cuisines: ['Steakhouse', 'International', 'Seafood', 'Bar'],
    cuisineOrigins: ['South African', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Bars & Pubs'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Steak Frites', 'Beef', 'Seafood', 'Salad', 'Burger and Fries'],
    priceCategory: '$$$$',
    priceTier: 'Fine Dining',
    dietaryRestrictions: [],
    greatFor: ['Couples', 'Special Occasions', 'Families with Children', 'Fine Dining'],
    features: ['Outdoor Seating', 'Reservations', 'Live Music', 'Full Bar', 'Parking', 'Wheelchair Accessible'],
    collectionIds: ['fine-dining', 'top-restaurants'],
    popularityScore: 86,
    shortDescription:
      "Refined steakhouse and garden-terrace grill at Sandy's Creations Resort showcasing aged steaks, fresh salad bar, seafood platters and Friday live music evenings.",
    highlights: [
      'Aged grilled steaks, ribs & fresh salad bar',
      "Lush landscaped resort gardens at Sandy's Creations",
      'Cocktail pool bar & Friday evening live music',
    ],
    menuUrl: 'https://www.sandyscreations.net/',
    images: [
      '/src/assets/images/restaurants/lusaka/harrys_grill_food.jpg',
      '/src/assets/images/restaurants/lusaka/harrys_grill_sandys.jpg',
    ],
    coordinates: { lat: -15.5236, lng: 28.2681 },
    schedule: {
      mode: 'unverified',
      summary: "Daily resort dining · Confirm current hours via Sandy's Creations",
    },
    timeSlots: ['12:30', '18:00', '19:30', '20:30'],
    diningOptions: [
      {
        id: 'harrys-grill-hold',
        name: "Harry's Grill Table Request",
        description: "Reserve steakhouse seating at Sandy's Creations Resort",
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-dar-lalla-lusaka',
    rank: 18,
    name: 'Dar Lalla',
    city: 'Lusaka',
    address: 'Plot 5755 Mwembele Rd / Kabulonga area, Lusaka',
    neighborhood: 'Kabulonga · Lusaka',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Moroccan, Mediterranean',
    cuisines: ['Moroccan', 'Mediterranean', 'Vegetarian', 'African'],
    cuisineOrigins: ['Moroccan', 'Mediterranean'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Dinner'],
    dishes: ['Beef', 'Chicken Dishes', 'Salad', 'Desserts'],
    priceCategory: '$$$$',
    priceTier: 'Fine Dining',
    dietaryRestrictions: ['Vegetarian Friendly', 'Halal'],
    greatFor: ['Couples', 'Romantic Dining', 'Special Occasions', 'Fine Dining'],
    features: ['Reservations', 'Private Dining', 'Outdoor Seating', 'Parking'],
    collectionIds: ['fine-dining'],
    popularityScore: 85,
    shortDescription:
      'Intimate Moroccan dining house in Lusaka preparing slow-braised lamb tagines with prunes and almonds, aromatic couscous platters and mint tea service.',
    highlights: [
      'Traditional clay-pot lamb & vegetable tagines',
      'Warm Moroccan hospitality, lanterns & courtyard ambiance',
      'Hand-rolled couscous, pastilla & fresh mint tea',
    ],
    images: ['/src/assets/images/restaurants/lusaka/dar_lalla.jpg'],
    coordinates: { lat: -15.4265, lng: 28.3385 },
    schedule: {
      mode: 'unverified',
      summary: 'Evening dining by reservation · Confirm seatings with venue',
    },
    timeSlots: ['18:30', '19:30', '20:30'],
    diningOptions: [
      {
        id: 'dar-lalla-hold',
        name: 'Moroccan Tasting Table Request',
        description: 'Request evening dining reservation at Dar Lalla',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-piatto-lusaka',
    rank: 19,
    name: 'Piatto Restaurant',
    city: 'Lusaka',
    address: 'Embassy Mall, Kafue Rd, Lusaka',
    neighborhood: 'Embassy Mall · Kafue Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Mediterranean, Italian, Sushi, Café',
    cuisines: ['Mediterranean', 'Italian', 'Pizza', 'Sushi', 'Seafood', 'Café'],
    cuisineOrigins: ['Mediterranean', 'Italian', 'Japanese'],
    establishmentTypes: ['Restaurants', 'Coffee & Tea'],
    mealTypes: ['Breakfast', 'Brunch', 'Lunch', 'Dinner'],
    dishes: ['Pasta', 'Pizza', 'Sushi', 'Seafood', 'Salad', 'Steak Frites'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Families with Children', 'Business Meetings', 'Groups', 'Couples'],
    features: ['Outdoor Seating', 'Full Bar', 'Free Wi-Fi', 'Takeout', 'Parking', 'Wheelchair Accessible'],
    collectionIds: ['top-restaurants'],
    popularityScore: 88,
    shortDescription:
      'All-day Mediterranean kitchen and bistro at Embassy Mall serving freshly rolled pasta, wood-fired pizzas, sushi platters, morning breakfasts and cocktails.',
    highlights: [
      'Mediterranean seafood grills, handmade pasta & pizzas',
      'Fresh sushi bar alongside classic breakfasts & espresso',
      'Modern sunlit terrace at Embassy Mall',
    ],
    menuUrl: 'https://piattozambia.com/',
    images: [
      '/src/assets/images/restaurants/lusaka/piatto_1.jpg',
      '/src/assets/images/restaurants/lusaka/piatto_2.jpg',
    ],
    coordinates: { lat: -15.4647, lng: 28.2738 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 08:00–22:30',
      weeklyIntervals: DAILY_INTERVAL(8 * 60, 22 * 60 + 30),
    },
    timeSlots: ['09:00', '12:30', '18:30', '20:15'],
    diningOptions: [
      {
        id: 'piatto-hold',
        name: 'Embassy Mall Table Hold',
        description: 'Reserve breakfast, lunch or dinner table at Piatto',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-cremosa-lusaka',
    rank: 20,
    name: 'Cremosa',
    city: 'Lusaka',
    address: 'Plot 3632 Manda Hill Rd, Olympia Park, Lusaka',
    neighborhood: 'Olympia Park · Manda Hill Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Lebanese, Indian, Dessert, Café',
    cuisines: ['Lebanese', 'Indian', 'Vegetarian', 'Café'],
    cuisineOrigins: ['Lebanese', 'Indian'],
    establishmentTypes: ['Restaurants', 'Dessert', 'Bakeries', 'Quick Bites'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Chicken Dishes', 'Sandwiches', 'Salad', 'Desserts'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly', 'Halal'],
    greatFor: ['Families with Children', 'Groups', 'Celebrations'],
    features: ['Outdoor Seating', 'Takeout', 'Delivery', 'Parking'],
    collectionIds: [],
    popularityScore: 84,
    shortDescription:
      'Dual Lebanese and Indian culinary house and artisan patisserie in Olympia serving crisp falafel wraps, creamy chicken shawarma, butter chicken and house-churned gelato.',
    highlights: [
      'Authentic Lebanese mezze, crispy falafel & charcoal shawarma',
      'North Indian curries & freshly churned artisanal gelato',
      'Custom celebration cakes & specialty pastries',
    ],
    menuUrl: 'https://cremosazambia.com/',
    images: ['/src/assets/images/restaurants/lusaka/cremosa_1.jpg'],
    coordinates: { lat: -15.3948, lng: 28.3081 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 08:30–21:30',
      weeklyIntervals: DAILY_INTERVAL(8 * 60 + 30, 21 * 60 + 30),
    },
    timeSlots: ['12:00', '15:00', '18:30', '20:00'],
    diningOptions: [
      {
        id: 'cremosa-hold',
        name: 'Olympia Dining & Patisserie Hold',
        description: 'Reserve a table at Cremosa Olympia Park; settle on site',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-bombay-lounge-lusaka',
    rank: 21,
    name: 'Bombay Lounge',
    city: 'Lusaka',
    address: 'EastPark Mall, Great East Rd, Lusaka',
    neighborhood: 'EastPark Mall · Great East Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Indian, Asian',
    cuisines: ['Indian', 'Asian', 'Vegetarian'],
    cuisineOrigins: ['Indian'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Chicken Dishes', 'Fish', 'Salad'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly', 'Halal'],
    greatFor: ['Families with Children', 'Groups'],
    features: ['Parking', 'Takeout'],
    collectionIds: [],
    popularityScore: 70,
    shortDescription:
      'Indian dining venue formerly operating at EastPark Mall with traditional tandoori grills, curries and biryanis. Directory records indicate the EastPark Mall branch has permanently closed.',
    highlights: [
      'Traditional North Indian tandoori specialties & curries',
      'Note: Reported permanently closed at EastPark Mall',
    ],
    images: ['/src/assets/images/restaurants/lusaka/bombay_lounge.jpg'],
    coordinates: { lat: -15.3944, lng: 28.3289 },
    schedule: {
      mode: 'closed',
      summary: 'Closed · EastPark Mall branch reported permanently closed',
    },
    timeSlots: ['12:30', '19:00'],
    diningOptions: [
      {
        id: 'bombay-lounge-info',
        name: 'Historical Directory Listing (Closed)',
        description: 'Listed for reference; check alternative Lusaka Indian kitchens',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-mozambik-lusaka',
    rank: 22,
    name: 'Mozambik Lusaka',
    city: 'Lusaka',
    address: 'Pinnacle Mall, Kafue Rd, Makeni / Lusaka',
    neighborhood: 'Pinnacle Mall · Makeni',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'African, Seafood, International',
    cuisines: ['African', 'Seafood', 'International', 'Bar'],
    cuisineOrigins: ['Portuguese', 'South African'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Seafood', 'Chicken Dishes', 'Fish', 'Steak Frites'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: [],
    greatFor: ['Families with Children', 'Groups', 'Celebrations'],
    features: ['Outdoor Seating', 'Full Bar', 'Reservations', 'Takeout', 'Parking'],
    collectionIds: ['top-restaurants'],
    popularityScore: 87,
    shortDescription:
      'Coastal Afro-Portuguese restaurant at Pinnacle Mall famed for flame-grilled Mozambique prawns, creamy peri-peri half chicken, prego rolls and tropical cocktails.',
    highlights: [
      'Flame-grilled Mozambique prawns in lemon-garlic peri-peri butter',
      'Half or full peri-peri chicken with crispy chips',
      'Relaxed indoor & veranda terrace at Pinnacle Mall',
    ],
    menuUrl: 'https://www.mozambik.co.za/',
    images: [
      '/src/assets/images/restaurants/lusaka/mozambik_1.webp',
      '/src/assets/images/restaurants/lusaka/mozambik_2.webp',
    ],
    coordinates: { lat: -15.4682, lng: 28.2671 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 11:00–22:00',
      weeklyIntervals: DAILY_INTERVAL(11 * 60, 22 * 60),
    },
    timeSlots: ['12:30', '14:30', '18:30', '20:00'],
    diningOptions: [
      {
        id: 'mozambik-hold',
        name: 'Afro-Portuguese Table Hold',
        description: 'Reserve veranda or dining room seating at Pinnacle Mall',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-mpoto-yathu-lusaka',
    rank: 23,
    name: 'Mpoto Yathu',
    city: 'Lusaka',
    address: '21 Omelo Mumba Rd, Rhodes Park, Lusaka',
    neighborhood: 'Rhodes Park · 21 Omelo Mumba Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'African, Zambian Traditional',
    cuisines: ['African'],
    cuisineOrigins: ['Zambian'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Local Zambian Dishes', 'Fish', 'Chicken Dishes', 'Beef'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: [],
    greatFor: ['Families with Children', 'Groups', 'Business Meetings', 'Special Occasions'],
    features: ['Outdoor Seating', 'Live Music', 'Full Bar', 'Takeout', 'Parking'],
    collectionIds: ['top-restaurants'],
    popularityScore: 90,
    shortDescription:
      'Beloved Rhodes Park Zambian kitchen serving slow-simmered village chicken, charred Lake Kariba bream, beef shoka steak, Delele and warm nshima under shaded garden seating.',
    highlights: [
      'Authentic Zambian village chicken, Kariba bream & beef stews',
      'Freshly prepared nshima paired with pumpkin leaves & groundnuts',
      'Vibrant Rhodes Park garden terrace',
    ],
    images: ['/src/assets/images/restaurants/lusaka/mpoto_yathu.jpg'],
    coordinates: { lat: -15.4027, lng: 28.3029 },
    schedule: {
      mode: 'clock',
      summary: 'Mon–Thu & Sat 12:00–17:00 · Fri 12:00–18:30 · Sun Closed',
      weeklyIntervals: {
        0: [],
        1: [{ openMinutes: 12 * 60, closeMinutes: 17 * 60 }],
        2: [{ openMinutes: 12 * 60, closeMinutes: 17 * 60 }],
        3: [{ openMinutes: 12 * 60, closeMinutes: 17 * 60 }],
        4: [{ openMinutes: 12 * 60, closeMinutes: 17 * 60 }],
        5: [{ openMinutes: 12 * 60, closeMinutes: 18 * 60 + 30 }],
        6: [{ openMinutes: 12 * 60, closeMinutes: 17 * 60 }],
      },
    },
    timeSlots: ['12:15', '13:15', '14:30', '16:00'],
    diningOptions: [
      {
        id: 'mpoto-yathu-hold',
        name: 'Zambian Lunch Table Hold',
        description: 'Reserve midday garden seating in Rhodes Park',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-horse-shoe-lusaka',
    rank: 24,
    name: 'The Horse Shoe',
    city: 'Lusaka',
    address: 'Plot 4923 Kabelenga Rd / Fairview, Lusaka',
    neighborhood: 'Fairview · Lusaka',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Steakhouse, Pub, Bar',
    cuisines: ['Steakhouse', 'Pub', 'Bar'],
    cuisineOrigins: ['South African', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Bars & Pubs'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Beef', 'Steak Frites', 'Burger and Fries'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: [],
    greatFor: ['Groups', 'Solo Dining'],
    features: ['Full Bar', 'Parking'],
    collectionIds: [],
    popularityScore: 68,
    shortDescription:
      'Long-running classic Lusaka steakhouse and pub formerly cherished for prime grilled steaks and pub hospitality. Directory records indicate the venue is permanently closed.',
    highlights: [
      'Historic Lusaka pub & steakhouse dining room',
      'Note: Reported permanently closed',
    ],
    images: ['/src/assets/images/horse_shoe_steakhouse_lusaka_1796489843707.jpg'],
    coordinates: { lat: -15.4089, lng: 28.2944 },
    schedule: {
      mode: 'closed',
      summary: 'Closed · Venue reported permanently closed',
    },
    timeSlots: ['12:30', '19:00'],
    diningOptions: [
      {
        id: 'horse-shoe-info',
        name: 'Historical Directory Listing (Closed)',
        description: 'Retained for directory completeness; venue is permanently closed',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-eataly-pizzeria-lusaka',
    rank: 25,
    name: 'Eataly Pizzeria',
    city: 'Lusaka',
    address: 'Twikatane Rd, Rhodes Park, Lusaka',
    neighborhood: 'Rhodes Park · Twikatane Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Italian, Pizza, Sushi',
    cuisines: ['Italian', 'Pizza', 'Sushi', 'Vegetarian'],
    cuisineOrigins: ['Italian', 'Japanese'],
    establishmentTypes: ['Restaurants', 'Quick Bites'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Pizza', 'Pasta', 'Sushi', 'Salad', 'Desserts'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Families with Children', 'Groups', 'Couples'],
    features: ['Outdoor Seating', 'Takeout', 'Delivery', 'Free Wi-Fi', 'Parking'],
    collectionIds: ['local-eats'],
    popularityScore: 86,
    shortDescription:
      'Family-friendly Rhodes Park pizzeria baking crisp wood-fired Italian pizzas alongside handmade pasta, fresh sushi platters and outdoor play garden seating.',
    highlights: [
      'Wood-fired Margherita, pepperoni & seafood pizzas',
      'Freshly rolled sushi bar & homemade Italian pasta',
      'Garden tables with dedicated family play space',
    ],
    images: ['/src/assets/images/restaurants/lusaka/eataly_pizzeria.jpg'],
    coordinates: { lat: -15.4004, lng: 28.3088 },
    schedule: {
      mode: 'clock',
      summary: 'Mon–Thu 10:00–21:00 · Fri 10:00–22:00 · Sat 11:00–22:00 · Sun 11:00–21:00',
      weeklyIntervals: {
        0: [{ openMinutes: 11 * 60, closeMinutes: 21 * 60 }],
        1: [{ openMinutes: 10 * 60, closeMinutes: 21 * 60 }],
        2: [{ openMinutes: 10 * 60, closeMinutes: 21 * 60 }],
        3: [{ openMinutes: 10 * 60, closeMinutes: 21 * 60 }],
        4: [{ openMinutes: 10 * 60, closeMinutes: 22 * 60 }],
        5: [{ openMinutes: 10 * 60, closeMinutes: 22 * 60 }],
        6: [{ openMinutes: 11 * 60, closeMinutes: 22 * 60 }],
      },
    },
    timeSlots: ['12:30', '17:30', '19:00', '20:30'],
    diningOptions: [
      {
        id: 'eataly-hold',
        name: 'Pizzeria Garden Table Hold',
        description: 'Reserve indoor or garden table in Rhodes Park',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-curate-lusaka',
    rank: 26,
    name: 'Curate Restaurant',
    city: 'Lusaka',
    address: 'InterContinental Lusaka, Haile Selassie Ave, Longacres, Lusaka',
    neighborhood: 'Longacres · InterContinental Lusaka',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'International, African, European',
    cuisines: ['International', 'African', 'European', 'Seafood', 'Healthy Food'],
    cuisineOrigins: ['Zambian', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Breakfast', 'Brunch', 'Lunch', 'Dinner'],
    dishes: ['Beef', 'Seafood', 'Fish', 'Salad', 'Pasta', 'Desserts'],
    priceCategory: '$$$$',
    priceTier: 'Fine Dining',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Business Meetings', 'Families with Children', 'Special Occasions', 'Fine Dining'],
    features: ['Outdoor Seating', 'Buffet', 'Reservations', 'Full Bar', 'Free Wi-Fi', 'Parking', 'Wheelchair Accessible'],
    collectionIds: [],
    popularityScore: 85,
    shortDescription:
      'Signature all-day dining room at InterContinental Lusaka combining lavish international breakfast and Sunday lunch buffets with al fresco garden dining.',
    highlights: [
      'Extensive international & Zambian hotel breakfast and dinner buffets',
      'Live grill cooking stations & fresh pastry counter',
      'Polished InterContinental service in Longacres',
    ],
    images: [
      '/src/assets/images/restaurants/lusaka/curate_dining.jpg',
      '/src/assets/images/hotels/14_intercontinental_lusaka.webp',
    ],
    coordinates: { lat: -15.4153, lng: 28.3081 },
    schedule: {
      mode: 'unverified',
      summary: 'All-day hotel dining · Confirm buffet times with InterContinental Lusaka',
    },
    timeSlots: ['08:00', '12:30', '18:30', '20:00'],
    diningOptions: [
      {
        id: 'curate-hold',
        name: 'Hotel Dining & Buffet Hold',
        description: 'Reserve breakfast, lunch or dinner table at InterContinental Lusaka',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-dacapo-lusaka',
    rank: 27,
    name: 'Dacapo Coffee and Lounge Bar',
    city: 'Lusaka',
    address: 'Showgrounds / EastPark area, Great East Rd, Lusaka',
    neighborhood: 'Great East Rd · Showgrounds',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Café, Italian, Bar',
    cuisines: ['Café', 'Italian', 'Pizza', 'Bar'],
    cuisineOrigins: ['Italian', 'Other International Cuisines'],
    establishmentTypes: ['Coffee & Tea', 'Bars & Pubs', 'Restaurants'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Pizza', 'Pasta', 'Sandwiches', 'Desserts', 'Salad'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: [],
    greatFor: ['Business Meetings', 'Solo Dining', 'Groups'],
    features: ['Outdoor Seating', 'Full Bar', 'Free Wi-Fi', 'Takeout', 'Parking'],
    collectionIds: [],
    popularityScore: 81,
    shortDescription:
      'Italian-inspired espresso café by day and cocktail lounge by night serving paninis, wood-fired pizzas, pastas and evening drinks until midnight.',
    highlights: [
      'Italian espresso, toasted paninis & fresh pastries',
      'Late evening lounge bar serving wood-fired pizzas & cocktails',
      'Convenient Great East Rd meeting spot',
    ],
    images: ['/src/assets/images/dacapo_lounge_lusaka_1796489843847.jpg'],
    coordinates: { lat: -15.3919, lng: 28.3204 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 09:00–00:00',
      weeklyIntervals: DAILY_INTERVAL(9 * 60, 24 * 60),
    },
    timeSlots: ['10:00', '13:00', '18:30', '21:00'],
    diningOptions: [
      {
        id: 'dacapo-hold',
        name: 'Café & Lounge Table Hold',
        description: 'Reserve morning coffee or evening lounge table',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-hot-wok-lusaka',
    rank: 28,
    name: 'Hot Wok',
    city: 'Lusaka',
    address: '28A Joseph Mwilwa Rd, Rhodes Park, Lusaka',
    neighborhood: 'Rhodes Park · 28A Joseph Mwilwa Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Chinese, Indian, Asian',
    cuisines: ['Chinese', 'Indian', 'Asian', 'Vegetarian'],
    cuisineOrigins: ['Chinese', 'Indian'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Chicken Dishes', 'Beef', 'Seafood', 'Fish'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly', 'Vegan Options', 'Halal'],
    greatFor: ['Families with Children', 'Groups', 'Business Meetings'],
    features: ['Reservations', 'Takeout', 'Delivery', 'Parking'],
    collectionIds: ['top-restaurants'],
    popularityScore: 85,
    shortDescription:
      'Long-established Rhodes Park favourite preparing dual Chinese and Indian menus—from sizzling Szechuan beef and dim sum to crisp spring rolls and aromatic curries.',
    highlights: [
      'Sizzling Szechuan stir-fries, dim sum & Hakka noodles',
      'Full complementary North Indian curry & tandoori menu',
      'Popular dine-in & takeaway option in Rhodes Park',
    ],
    images: ['/src/assets/images/restaurants/lusaka/hot_wok.jpg'],
    coordinates: { lat: -15.4063, lng: 28.3036 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 12:00–14:30 & 18:00–22:00',
      weeklyIntervals: {
        0: [
          { openMinutes: 12 * 60, closeMinutes: 14 * 60 + 30 },
          { openMinutes: 18 * 60, closeMinutes: 22 * 60 },
        ],
        1: [
          { openMinutes: 12 * 60, closeMinutes: 14 * 60 + 30 },
          { openMinutes: 18 * 60, closeMinutes: 22 * 60 },
        ],
        2: [
          { openMinutes: 12 * 60, closeMinutes: 14 * 60 + 30 },
          { openMinutes: 18 * 60, closeMinutes: 22 * 60 },
        ],
        3: [
          { openMinutes: 12 * 60, closeMinutes: 14 * 60 + 30 },
          { openMinutes: 18 * 60, closeMinutes: 22 * 60 },
        ],
        4: [
          { openMinutes: 12 * 60, closeMinutes: 14 * 60 + 30 },
          { openMinutes: 18 * 60, closeMinutes: 22 * 60 },
        ],
        5: [
          { openMinutes: 12 * 60, closeMinutes: 14 * 60 + 30 },
          { openMinutes: 18 * 60, closeMinutes: 22 * 60 },
        ],
        6: [
          { openMinutes: 12 * 60, closeMinutes: 14 * 60 + 30 },
          { openMinutes: 18 * 60, closeMinutes: 22 * 60 },
        ],
      },
    },
    timeSlots: ['12:30', '13:30', '18:30', '20:00'],
    diningOptions: [
      {
        id: 'hot-wok-hold',
        name: 'Lunch or Dinner Table Hold',
        description: 'Reserve lunch or dinner seating on Joseph Mwilwa Rd',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-garden-cafe-buddha-bar-lusaka',
    rank: 29,
    name: 'The Garden Café & Buddha Bar',
    city: 'Lusaka',
    address: '4 Zimbabwe Rd, Rhodes Park (Leopards Hill & Rhodes Park), Lusaka',
    neighborhood: 'Rhodes Park · 4 Zimbabwe Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Café, Healthy Food, Asian, Bar',
    cuisines: ['Café', 'Healthy Food', 'Mediterranean', 'Asian', 'Bar', 'Vegetarian'],
    cuisineOrigins: ['Mediterranean', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Coffee & Tea', 'Bars & Pubs'],
    mealTypes: ['Breakfast', 'Brunch', 'Lunch', 'Dinner'],
    dishes: ['Salad', 'Sandwiches', 'Pizza', 'Chicken Dishes', 'Sushi'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: [
      'Vegetarian Friendly',
      'Vegan Options',
      'Gluten-Free Options',
      'Dairy-Free Options',
    ],
    greatFor: ['Couples', 'Groups', 'Solo Dining', 'Celebrations'],
    features: ['Outdoor Seating', 'Full Bar', 'Free Wi-Fi', 'Live Music', 'Parking'],
    collectionIds: ['top-restaurants'],
    popularityScore: 86,
    shortDescription:
      'Lush tropical garden café and open-air Buddha Bar serving nourishing bowls, wraps, wood-fired flatbreads and botanical sunset cocktails.',
    highlights: [
      'Shaded tropical garden decks with vibrant daytime café menu',
      'Plant-forward salads, Buddha bowls & craft sandwiches',
      'Atmospheric Buddha Bar evenings & weekend DJ sets',
    ],
    menuUrl: 'https://www.thekiwigardencafe.com/',
    images: ['/src/assets/images/restaurants/lusaka/garden_cafe_1.jpg'],
    coordinates: { lat: -15.4018, lng: 28.3134 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 10:00–22:00',
      weeklyIntervals: DAILY_INTERVAL(10 * 60, 22 * 60),
    },
    timeSlots: ['11:00', '13:00', '18:00', '20:00'],
    diningOptions: [
      {
        id: 'garden-cafe-hold',
        name: 'Garden Café & Bar Table Hold',
        description: 'Reserve garden seating for lunch or evening drinks',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-zoran-cafe-lusaka',
    rank: 30,
    name: 'Zoran Café',
    city: 'Lusaka',
    address: 'Levy Shopping Mall, Cnr Kabelenga & Church Rd, Lusaka',
    neighborhood: 'Levy Mall · City Centre',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'European, Café, Steakhouse',
    cuisines: ['European', 'Café', 'Steakhouse', 'Mediterranean', 'Bar'],
    cuisineOrigins: ['Mediterranean', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Coffee & Tea'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Beef', 'Steak Frites', 'Chicken Dishes', 'Salad', 'Burger and Fries', 'Sandwiches'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: [],
    greatFor: ['Business Meetings', 'Families with Children', 'Groups'],
    features: ['Outdoor Seating', 'Full Bar', 'Free Wi-Fi', 'Takeout', 'Parking', 'Wheelchair Accessible'],
    collectionIds: [],
    popularityScore: 82,
    shortDescription:
      'European-Balkan café and grill at Levy Mall dishing up authentic Serbian ćevapi, chargrilled pljeskavica, steaks, schnitzels and strong European espresso.',
    highlights: [
      'House-grilled Balkan ćevapi & stuffed pljeskavica platters',
      'Fresh European café salads, pastas & espresso',
      'Central Levy Shopping Mall terrace access',
    ],
    images: ['/src/assets/images/restaurants/lusaka/zoran_cafe.jpg'],
    coordinates: { lat: -15.4146, lng: 28.2856 },
    schedule: {
      mode: 'clock',
      summary: 'Tue–Sat 09:00–23:30 · Sun–Mon 12:00–21:30',
      weeklyIntervals: {
        0: [{ openMinutes: 12 * 60, closeMinutes: 21 * 60 + 30 }],
        1: [{ openMinutes: 12 * 60, closeMinutes: 21 * 60 + 30 }],
        2: [{ openMinutes: 9 * 60, closeMinutes: 23 * 60 + 30 }],
        3: [{ openMinutes: 9 * 60, closeMinutes: 23 * 60 + 30 }],
        4: [{ openMinutes: 9 * 60, closeMinutes: 23 * 60 + 30 }],
        5: [{ openMinutes: 9 * 60, closeMinutes: 23 * 60 + 30 }],
        6: [{ openMinutes: 9 * 60, closeMinutes: 23 * 60 + 30 }],
      },
    },
    timeSlots: ['12:30', '14:00', '18:30', '20:00'],
    diningOptions: [
      {
        id: 'zoran-hold',
        name: 'Levy Mall Café Table Hold',
        description: 'Reserve terrace or indoor seating at Levy Mall',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-copper-pot-lusaka',
    rank: 31,
    name: 'Copper Pot Restaurant at Neelkanth Sarovar Premiere',
    city: 'Lusaka',
    address: 'Plot 6111 Manchinchi Rd, Northmead / Kalundu, Lusaka',
    neighborhood: 'Northmead · Manchinchi Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Indian, International, African, Asian, Italian',
    cuisines: ['Indian', 'International', 'African', 'Asian', 'Italian', 'Vegetarian'],
    cuisineOrigins: ['Zambian', 'Indian', 'Italian', 'Chinese', 'Thai'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Breakfast', 'Brunch', 'Lunch', 'Dinner'],
    dishes: ['Chicken Dishes', 'Fish', 'Pasta', 'Local Zambian Dishes', 'Salad', 'Desserts'],
    priceCategory: '$$$$',
    priceTier: 'Fine Dining',
    dietaryRestrictions: ['Vegetarian Friendly', 'Vegan Options', 'Halal'],
    greatFor: ['Fine Dining', 'Business Meetings', 'Special Occasions', 'Families with Children'],
    features: ['Buffet', 'Reservations', 'Private Dining', 'Full Bar', 'Free Wi-Fi', 'Parking', 'Wheelchair Accessible'],
    collectionIds: ['fine-dining', 'top-restaurants'],
    popularityScore: 87,
    shortDescription:
      'Signature 24-hour fine dining restaurant at Neelkanth Sarovar Premiere featuring gourmet Indian curries, Zambian classics, Pan-Asian woks, Italian pastas and lavish hotel buffets.',
    highlights: [
      '24-hour five-star culinary kitchen spanning Indian, Zambian, Pan-Asian & Italian',
      'Chef-curated curries, live buffet counters & dessert stations',
      'Elegant business & family dining room',
    ],
    menuUrl: 'https://www.neelkanthsarovarpremiere.com/',
    images: ['/src/assets/images/restaurants/lusaka/copper_pot_curry.jpg'],
    coordinates: { lat: -15.3941, lng: 28.3016 },
    schedule: {
      mode: '24h',
      summary: 'Daily · Open 24 hours',
    },
    timeSlots: ['08:00', '13:00', '19:30', '21:30'],
    diningOptions: [
      {
        id: 'copper-pot-hold',
        name: 'Neelkanth Fine Dining Table Hold',
        description: 'Reserve 24-hour dining room seating; settle on site',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-busisiwe-bakery-lusaka',
    rank: 32,
    name: 'Busisiwe Cake & Bakeshop',
    city: 'Lusaka',
    address: 'Kabulonga / Woodlands Rd area, Lusaka',
    neighborhood: 'Kabulonga · Lusaka',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Bakery, Dessert, Café',
    cuisines: ['Café'],
    cuisineOrigins: ['Zambian', 'British'],
    establishmentTypes: ['Bakeries', 'Dessert', 'Coffee & Tea'],
    mealTypes: ['Breakfast', 'Brunch'],
    dishes: ['Desserts', 'Sandwiches'],
    priceCategory: '$$$$',
    priceTier: 'Fine Dining',
    dietaryRestrictions: [],
    greatFor: ['Special Occasions', 'Celebrations', 'Families with Children'],
    features: ['Takeout', 'Delivery', 'Reservations'],
    collectionIds: ['fine-dining'],
    popularityScore: 80,
    shortDescription:
      'Bespoke Lusaka patisserie and celebration cake studio creating luxury tiered cakes, gourmet cupcakes, artisan tarts and fine pastries for special occasions.',
    highlights: [
      'Handcrafted bespoke wedding & milestone celebration cakes',
      'Rich chocolate ganache, red velvet & salted caramel layers',
      'Made-to-order patisserie boxes for gifting & events',
    ],
    images: ['/src/assets/images/restaurants/lusaka/busisiwe_bakery.jpg'],
    coordinates: { lat: -15.4302, lng: 28.3341 },
    schedule: {
      mode: 'unverified',
      summary: 'Custom bakery & pre-orders · Confirm collection hours with bakery',
    },
    timeSlots: ['09:30', '11:30', '14:30', '16:00'],
    diningOptions: [
      {
        id: 'busisiwe-hold',
        name: 'Tasting & Cake Order Inquiry',
        description: 'Schedule pastry consultation or cake collection window',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-lilayi-lodge-lusaka',
    rank: 33,
    name: 'Lilayi Lodge',
    city: 'Lusaka',
    address: 'Lilayi Game Reserve, South of Kafue Rd, Lusaka',
    neighborhood: 'Lilayi Game Reserve · Lusaka South',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'International, African, European',
    cuisines: ['International', 'African', 'European', 'Steakhouse'],
    cuisineOrigins: ['Zambian', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Breakfast', 'Brunch', 'Lunch', 'Dinner'],
    dishes: ['Beef', 'Steak Frites', 'Fish', 'Salad', 'Desserts', 'Local Zambian Dishes'],
    priceCategory: '$$$$',
    priceTier: 'Fine Dining',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Couples', 'Romantic Dining', 'Special Occasions', 'Fine Dining', 'Families with Children'],
    features: ['Outdoor Seating', 'Reservations', 'Private Dining', 'Full Bar', 'Scenic Views', 'Parking'],
    collectionIds: ['local-eats', 'fine-dining'],
    popularityScore: 92,
    shortDescription:
      'Tranquil game-reserve fine dining room and cellar veranda 25 minutes south of central Lusaka, pairing estate-raised beef and seasonal produce with curated South African & international wines.',
    highlights: [
      'Private game reserve terrace overlooking bushveld gardens',
      'Signature aged beef tenderloin & extensive wine cellar',
      'Popular Sunday country brunch & sunset dinner escape',
    ],
    menuUrl: 'https://www.lilayilodge.com/',
    images: [
      '/src/assets/images/restaurants/lusaka/lilayi_dining.jpg',
      '/src/assets/images/hotels/23_lilayi_lodge.jpg',
    ],
    coordinates: { lat: -15.5293, lng: 28.2995 },
    schedule: {
      mode: 'unverified',
      summary: 'Reservation recommended · Confirm seasonal meal seatings via lilayilodge.com',
    },
    timeSlots: ['09:00', '12:30', '18:30', '20:00'],
    reservationRequired: true,
    diningOptions: [
      {
        id: 'lilayi-hold',
        name: 'Game Reserve Veranda Table Request',
        description: 'Request reserve restaurant seating at Lilayi Lodge',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-bonanza-golf-lusaka',
    rank: 34,
    name: 'Bonanza Golf Course Restaurant',
    city: 'Lusaka',
    address: 'Bonanza Estate, Ngwerere Rd, Lusaka North',
    neighborhood: 'Bonanza Estate · Ngwerere Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'International, Café, Pizza',
    cuisines: ['International', 'Café', 'Pizza', 'Steakhouse', 'Bar'],
    cuisineOrigins: ['Zambian', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Bars & Pubs'],
    mealTypes: ['Breakfast', 'Brunch', 'Lunch', 'Dinner'],
    dishes: ['Burger and Fries', 'Pizza', 'Beef', 'Sandwiches', 'Salad'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: [],
    greatFor: ['Families with Children', 'Groups', 'Business Meetings'],
    features: ['Outdoor Seating', 'Scenic Views', 'Full Bar', 'Free Wi-Fi', 'Parking'],
    collectionIds: ['local-eats'],
    popularityScore: 82,
    shortDescription:
      'Breezy championship golf clubhouse veranda overlooking rolling acacia fairways, serving hearty golfer breakfasts, wood-fired pizzas, gourmet burgers and sundowners.',
    highlights: [
      'Panoramic 18th-green & acacia woodland dining deck',
      'Fresh wood-fired pizzas, clubhouse breakfasts & burgers',
      'Adjacent to Ciêla Resort & Bonanza Estate greens',
    ],
    menuUrl: 'https://www.bonanzagolfcourse.com/',
    images: [
      '/src/assets/images/restaurants/lusaka/bonanza_1.webp',
      '/src/assets/images/bonanza_golf_course_lusaka_1796149133421.jpg',
    ],
    coordinates: { lat: -15.2812, lng: 28.3164 },
    schedule: {
      mode: 'unverified',
      summary: 'Daily clubhouse service · Confirm current hours on bonanzagolfcourse.com',
    },
    timeSlots: ['08:30', '12:30', '16:30', '18:30'],
    diningOptions: [
      {
        id: 'bonanza-hold',
        name: 'Clubhouse Veranda Table Hold',
        description: 'Reserve breakfast, lunch or sunset terrace seating',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-dewberry-cottage-lusaka',
    rank: 35,
    name: 'Dewberry Cottage',
    city: 'Lusaka',
    address: 'Kafue Rd / Chilanga Garden Corridor, Lusaka South',
    neighborhood: 'Lusaka South · Kafue Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'European, Café',
    cuisines: ['European', 'Café', 'Healthy Food'],
    cuisineOrigins: ['British', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Coffee & Tea', 'Bakeries'],
    mealTypes: ['Breakfast', 'Brunch', 'Lunch'],
    dishes: ['Sandwiches', 'Salad', 'Chicken Dishes', 'Desserts'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: [],
    greatFor: ['Couples', 'Families with Children', 'Solo Dining'],
    features: ['Outdoor Seating', 'Parking', 'Takeout'],
    collectionIds: ['local-eats'],
    popularityScore: 79,
    shortDescription:
      'Charming country cottage tea garden surrounded by blooming flowerbeds serving slow-cooked country lunches, homemade pies, quiches, scones and artisan cakes.',
    highlights: [
      'Quaint English-style garden courtyard & cottage veranda',
      'Freshly baked pies, seasonal salads, scones & cakes',
      'Relaxed weekend brunch & morning coffee retreat',
    ],
    images: ['/src/assets/images/dewberry_cottage_lusaka_1796489843197.jpg'],
    coordinates: { lat: -15.5112, lng: 28.2735 },
    schedule: {
      mode: 'unverified',
      summary: 'Daytime cottage service · Call venue to confirm seasonal hours',
    },
    timeSlots: ['09:30', '11:30', '13:30'],
    diningOptions: [
      {
        id: 'dewberry-hold',
        name: 'Garden Tea & Lunch Hold',
        description: 'Reserve outdoor garden seating at Dewberry Cottage',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-scallywags-lusaka',
    rank: 36,
    name: 'Scallywags Café and Restaurant',
    city: 'Lusaka',
    address: 'Nangwenya Rd, Rhodes Park, Lusaka',
    neighborhood: 'Rhodes Park · Nangwenya Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Café, Healthy Food, International',
    cuisines: ['Café', 'Healthy Food', 'Vegetarian', 'International'],
    cuisineOrigins: ['British', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Coffee & Tea', 'Quick Bites'],
    mealTypes: ['Breakfast', 'Brunch', 'Lunch'],
    dishes: ['Sandwiches', 'Salad', 'Burger', 'Desserts'],
    priceCategory: '$',
    priceTier: 'Cheap Eats',
    dietaryRestrictions: ['Vegetarian Friendly', 'Vegan Options', 'Dairy-Free Options'],
    greatFor: ['Families with Children', 'Solo Dining', 'Groups'],
    features: ['Outdoor Seating', 'Free Wi-Fi', 'Takeout', 'Parking'],
    collectionIds: ['local-eats'],
    popularityScore: 81,
    shortDescription:
      'Casual leafy Rhodes Park café known for fresh wraps, toasted paninis, fruit smoothies, iced coffees and generous slices of homemade cake.',
    highlights: [
      'Freshly blended smoothies, wraps & wholesome café plates',
      'Leafy outdoor veranda ideal for casual coffee catch-ups',
      'Homemade cakes & morning breakfast specials',
    ],
    images: ['/src/assets/images/scallywags_cafe_lusaka_1796489843988.jpg'],
    coordinates: { lat: -15.4021, lng: 28.3168 },
    schedule: {
      mode: 'unverified',
      summary: 'Daytime café service · Confirm current opening hours locally',
    },
    timeSlots: ['08:30', '10:30', '12:30', '14:30'],
    diningOptions: [
      {
        id: 'scallywags-hold',
        name: 'Café Terrace Hold',
        description: 'Reserve a table at Scallywags Café in Rhodes Park',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-gourmet-restaurant-lusaka',
    rank: 37,
    name: 'Gourmet Restaurant',
    city: 'Lusaka',
    address: 'EastPark Mall, Great East Rd, Lusaka',
    neighborhood: 'EastPark Mall · Great East Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Mediterranean, Lebanese, International, Café',
    cuisines: ['Mediterranean', 'Lebanese', 'International', 'Café', 'Pizza'],
    cuisineOrigins: ['Mediterranean', 'Lebanese', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Coffee & Tea'],
    mealTypes: ['Breakfast', 'Brunch', 'Lunch', 'Dinner'],
    dishes: ['Salad', 'Chicken Dishes', 'Pasta', 'Pizza', 'Burger and Fries', 'Sandwiches'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly', 'Halal'],
    greatFor: ['Families with Children', 'Business Meetings', 'Groups'],
    features: ['Outdoor Seating', 'Takeout', 'Free Wi-Fi', 'Parking', 'Wheelchair Accessible'],
    collectionIds: ['local-eats'],
    popularityScore: 83,
    shortDescription:
      'Busy EastPark Mall bistro serving Mediterranean platters, Lebanese mezze wraps, wood-fired pizzas, pastas, grilled meats and full breakfast menus.',
    highlights: [
      'All-day breakfasts, fresh mezze salads, pastas & grill platters',
      'Shaded pedestrian terrace at EastPark Mall',
      'Great casual stop for families & business meetings',
    ],
    menuUrl: 'https://www.gourmetrestaurant.net/',
    images: ['/src/assets/images/restaurants/lusaka/gourmet_1.jpg'],
    coordinates: { lat: -15.3949, lng: 28.3271 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 09:00–21:00',
      weeklyIntervals: DAILY_INTERVAL(9 * 60, 21 * 60),
    },
    timeSlots: ['09:30', '12:30', '18:00', '19:30'],
    diningOptions: [
      {
        id: 'gourmet-hold',
        name: 'EastPark Bistro Table Hold',
        description: 'Reserve indoor or outdoor seating at Gourmet Restaurant',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-la-bottega-lusaka',
    rank: 38,
    name: 'La Bottega',
    city: 'Lusaka',
    address: 'Chindo Rd, Woodlands / Kabulonga, Lusaka',
    neighborhood: 'Woodlands · Chindo Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Italian, Café, Dessert',
    cuisines: ['Italian', 'Café', 'Pizza', 'Vegetarian'],
    cuisineOrigins: ['Italian'],
    establishmentTypes: ['Restaurants', 'Coffee & Tea', 'Specialty Food Market', 'Dessert'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Pasta', 'Pizza', 'Desserts', 'Sandwiches', 'Salad'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Couples', 'Solo Dining', 'Families with Children'],
    features: ['Outdoor Seating', 'Takeout', 'Parking'],
    collectionIds: ['local-eats'],
    popularityScore: 84,
    shortDescription:
      'Authentic Italian café, gelateria and specialty deli on Chindo Rd crafting espresso, classic tiramisu, fresh pasta, paninis and imported Italian pantry goods.',
    highlights: [
      'Traditional Italian espresso, tiramisu & artisan gelato',
      'Fresh handmade pasta dishes & deli paninis',
      'Specialty Italian cheeses, olive oils & cured meats counter',
    ],
    images: ['/src/assets/images/restaurants/lusaka/la_bottega.jpg'],
    coordinates: { lat: -15.4391, lng: 28.3327 },
    schedule: {
      mode: 'unverified',
      summary: 'Italian café & deli hours · Confirm daily schedule at venue',
    },
    timeSlots: ['09:30', '12:30', '16:00', '19:00'],
    diningOptions: [
      {
        id: 'la-bottega-hold',
        name: 'Italian Café Table Hold',
        description: 'Reserve lunch, coffee or pasta table on Chindo Rd',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-corner-cafe-lusaka',
    rank: 39,
    name: 'The Corner Café',
    city: 'Lusaka',
    address: 'Leopards Hill Rd, Kabulonga, Lusaka',
    neighborhood: 'Kabulonga · Leopards Hill Rd',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Café, Quick Bites',
    cuisines: ['Café', 'Fast Food', 'Healthy Food'],
    cuisineOrigins: ['Other International Cuisines'],
    establishmentTypes: ['Coffee & Tea', 'Quick Bites', 'Bakeries'],
    mealTypes: ['Breakfast', 'Brunch', 'Lunch'],
    dishes: ['Sandwiches', 'Salad', 'Desserts'],
    priceCategory: '$',
    priceTier: 'Cheap Eats',
    dietaryRestrictions: [],
    greatFor: ['Solo Dining', 'Business Meetings', 'Families with Children'],
    features: ['Outdoor Seating', 'Free Wi-Fi', 'Takeout', 'Parking'],
    collectionIds: ['local-eats'],
    popularityScore: 79,
    shortDescription:
      'Warm neighborhood coffee shop in Kabulonga serving silky flat whites, toasted breakfast bagels, light salads, muffins and fresh daily pastries.',
    highlights: [
      'Barista-poured espresso, iced lattes & chai',
      'Fresh breakfast rolls, paninis & daily baked treats',
      'Quiet neighborhood nook for remote work or catch-ups',
    ],
    images: ['/src/assets/images/restaurants/lusaka/corner_cafe.jpg'],
    coordinates: { lat: -15.4342, lng: 28.3471 },
    schedule: {
      mode: 'unverified',
      summary: 'Morning & lunch café · Confirm opening hours at venue',
    },
    timeSlots: ['08:00', '10:00', '12:30', '14:30'],
    diningOptions: [
      {
        id: 'corner-cafe-hold',
        name: 'Neighborhood Coffee Table Hold',
        description: 'Reserve coffee or light breakfast seating in Kabulonga',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-zambean-coffee-lusaka',
    rank: 40,
    name: 'The Zambean Coffee Co.',
    city: 'Lusaka',
    address: 'Leopards Hill Business Park, Lusaka',
    neighborhood: 'Leopards Hill Business Park',
    rating: null,
    reviewCount: null,
    cuisineLabel: 'Café, Coffee Roastery',
    cuisines: ['Café', 'Healthy Food', 'Vegetarian'],
    cuisineOrigins: ['Zambian', 'Other International Cuisines'],
    establishmentTypes: ['Coffee & Tea', 'Bakeries', 'Quick Bites'],
    mealTypes: ['Breakfast', 'Brunch', 'Lunch'],
    dishes: ['Sandwiches', 'Salad', 'Desserts'],
    priceCategory: '$',
    priceTier: 'Cheap Eats',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Solo Dining', 'Business Meetings', 'Families with Children'],
    features: ['Outdoor Seating', 'Free Wi-Fi', 'Takeout', 'Parking'],
    collectionIds: ['budget-friendly-bites'],
    popularityScore: 84,
    shortDescription:
      'Independent Zambian specialty coffee roastery and sunlit garden café serving single-origin Zambian Arabica pours alongside croissants, breakfast bowls and sandwiches.',
    highlights: [
      'Single-origin Zambian-grown Arabica coffee roasted locally',
      'Crisp butter croissants, breakfast plates & cafe lunches',
      'Pet-friendly garden courtyard in Leopards Hill',
    ],
    images: ['/src/assets/images/restaurants/lusaka/zambean_coffee.jpg'],
    coordinates: { lat: -15.4581, lng: 28.3665 },
    schedule: {
      mode: 'unverified',
      summary: 'Daytime roastery & café · Confirm daily hours at venue',
    },
    timeSlots: ['08:00', '10:00', '12:30', '15:00'],
    diningOptions: [
      {
        id: 'zambean-hold',
        name: 'Roastery Garden Table Hold',
        description: 'Reserve sunlit garden seating for coffee or brunch',
        unitPrice: 0,
      },
    ],
  },
];

/**
 * Complete Livingstone Restaurants directory (Listings 1–30 in exact order).
 */
export const LIVINGSTONE_RESTAURANTS: RestaurantEntry[] = [
  {
    id: 'rest-elephant-cafe-livingstone',
    rank: 1,
    name: 'The Elephant Café',
    city: 'Livingstone',
    address: 'Upper Zambezi Riverbank, Mosi-oa-Tunya area, Livingstone',
    neighborhood: 'Upper Zambezi Riverbank',
    rating: 4.9,
    reviewCount: 797,
    cuisineLabel: 'African, Fusion',
    cuisines: ['African', 'Fusion'],
    cuisineOrigins: ['Zambian', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Crocodile Dishes', 'Salad', 'Fish', 'Local Zambian Dishes'],
    priceCategory: '$$$$',
    priceTier: 'Fine Dining',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Couples', 'Romantic Dining', 'Special Occasions', 'Fine Dining'],
    features: ['Waterfront Dining', 'Scenic Views', 'Reservations', 'Outdoor Seating', 'Full Bar'],
    collectionIds: ['top-restaurants', 'fine-dining'],
    popularityScore: 99,
    shortDescription:
      'A distinctive riverside fine-dining experience overlooking the Zambezi, known for its unique setting and memorable dining experience.',
    highlights: [
      'Crocodile ribs with sweet potato fries & wild bush botanicals',
      'Healthy breakfast, riverside tasting menus & curated cocktails',
      'Scenic Upper Zambezi riverfront deck (advance reservation required)',
    ],
    featuredReview: {
      excerpt: 'This was definitely one of our highlights of our first trip to Zambia.',
    },
    secondaryReviewExcerpt: 'Complete fine dining experience.',
    menuUrl: 'https://safpar.com/',
    images: [
      '/src/assets/images/restaurants/elephant_cafe_deck.jpg',
      '/src/assets/images/restaurants/elephant_cafe_food.jpg',
      '/src/assets/images/restaurants/elephant_cafe_main.jpg',
    ],
    photoCaptions: [
      'Riverside restaurant dining setup with Zambezi views',
      'Crocodile ribs with sweet potato fries, healthy breakfast & cocktails',
      'Upper Zambezi riverfront bar selection and dining experience',
    ],
    coordinates: { lat: -17.8548, lng: 25.7365 },
    reservationRequired: true,
    schedule: {
      mode: 'scheduled',
      summary:
        'Scheduled daily seatings 08:00–21:00 (Breakfast, Lunch, High Tea, Dinner · Reservation required)',
      reservationNote: 'Scheduled daily seatings · Advance reservation required',
      weeklyIntervals: DAILY_INTERVAL(8 * 60, 21 * 60),
    },
    timeSlots: ['09:00', '12:30', '15:30', '18:30'],
    diningOptions: [
      {
        id: 'elephant-cafe-seating',
        name: 'Riverside Dining Experience Estimate',
        description: 'Estimated per-guest multi-course bush fusion seating',
        unitPrice: 120,
      },
      {
        id: 'elephant-cafe-hold',
        name: 'Scheduled Seating Request',
        description:
          'Submit preferred seating window for confirmation by The Elephant Café',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-cafe-zambezi-livingstone',
    rank: 2,
    name: 'Cafe Zambezi',
    city: 'Livingstone',
    address: 'Plot 214–217, Mosi-oa-Tunya Rd, Livingstone',
    neighborhood: 'Mosi-oa-Tunya Rd · Town Centre',
    rating: 4.2,
    reviewCount: 1073,
    cuisineLabel: 'African, Bar',
    cuisines: ['African', 'Bar'],
    cuisineOrigins: ['Zambian', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Bars & Pubs'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Crocodile Dishes', 'Beef', 'Local Zambian Dishes', 'Burger and Fries'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Groups', 'Celebrations', 'Families with Children'],
    features: ['Outdoor Seating', 'Full Bar', 'Takeout', 'Parking'],
    collectionIds: ['local-eats'],
    popularityScore: 98,
    shortDescription:
      'Lively open-air Livingstone favourite along Mosi-oa-Tunya Road known for crocodile ribs, pan-African dishes, a bustling bar atmosphere and welcoming courtyard dining.',
    highlights: [
      'Signature crocodile ribs & traditional African dishes',
      'Lively courtyard bar atmosphere with chilled drinks',
      'Central Livingstone dining along Mosi-oa-Tunya Road',
    ],
    featuredReview: {
      excerpt: 'Main of Croc Ribs was a first for me.',
    },
    secondaryReviewExcerpt: 'Great restaurant.',
    images: [
      '/src/assets/images/restaurants/cafe_zambezi_food.jpg',
      '/src/assets/images/restaurants/cafe_zambezi_2.jpg',
      '/src/assets/images/restaurants/cafe_zambezi_plate.jpg',
      '/src/assets/images/restaurants/cafe_zambezi_1.jpg',
    ],
    photoCaptions: [
      'Crocodile ribs and signature African grill platter',
      'Bar atmosphere and courtyard seating',
      'African dishes served fresh from the kitchen',
      'Cafe Zambezi restaurant interior and dining room',
    ],
    coordinates: { lat: -17.8487, lng: 25.8548 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 07:30–24:00',
      weeklyIntervals: DAILY_INTERVAL(7 * 60 + 30, 24 * 60),
    },
    timeSlots: ['12:30', '18:30', '20:00', '21:30'],
    diningOptions: [
      {
        id: 'cafe-zambezi-platter',
        name: 'African Grill & Cocktail Estimate',
        description:
          'Estimated per-guest dinner platter & drinks on the terrace',
        unitPrice: 28,
      },
      {
        id: 'cafe-zambezi-hold',
        name: 'Courtyard Table Hold',
        description: 'Reserve a table; order à la carte',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-moonbow-livingstone',
    rank: 3,
    name: 'Moonbow Gatherings',
    city: 'Livingstone',
    address: 'Victoria Falls / Mosi-oa-Tunya National Park area, Livingstone',
    neighborhood: 'Victoria Falls Gorge Overlook',
    rating: 5.0,
    reviewCount: 13,
    cuisineLabel: 'African',
    cuisines: ['African'],
    cuisineOrigins: ['Zambian'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Dinner'],
    dishes: ['Beef', 'Fish', 'Local Zambian Dishes', 'Desserts'],
    priceCategory: '$$$$',
    priceTier: 'Fine Dining',
    dietaryRestrictions: [],
    greatFor: ['Couples', 'Romantic Dining', 'Special Occasions', 'Fine Dining', 'Groups'],
    features: ['Scenic Views', 'Waterfront Dining', 'Reservations', 'Private Dining', 'Outdoor Seating'],
    collectionIds: ['fine-dining'],
    popularityScore: 95,
    shortDescription:
      'An intimate, atmospheric dining experience in a natural setting near Victoria Falls.',
    highlights: [
      'Lantern-lit tables & sunset dining with Victoria Falls backdrop',
      'Intimate private & group dining experiences surrounded by nature',
      'Scheduled evening & lunar-rainbow gatherings',
    ],
    featuredReview: {
      excerpt: 'Must do in Livingstone.',
    },
    secondaryReviewExcerpt: 'Amazing experience.',
    images: [
      '/src/assets/images/restaurants/moonbow_main.jpg',
      '/src/assets/images/restaurants/moonbow_3.jpg',
      '/src/assets/images/restaurants/moonbow_2.jpg',
    ],
    photoCaptions: [
      'Lantern-lit tables in a nature-surrounded dining setup',
      'Sunset dining with Victoria Falls backdrop',
      'Group dining experiences under evening skies',
    ],
    coordinates: { lat: -17.9242, lng: 25.8576 },
    reservationRequired: true,
    schedule: {
      mode: 'unverified',
      summary: 'Scheduled sunset & evening gatherings · Confirm dates & times when booking',
      reservationNote: 'Evening & moonbow seatings · Advance booking required',
    },
    timeSlots: ['17:30', '18:30', '19:30', '20:30'],
    diningOptions: [
      {
        id: 'moonbow-evening',
        name: 'Moonbow Sunset Tasting Estimate',
        description:
          'Estimated per-guest lantern-lit Victoria Falls overlook dinner',
        unitPrice: 110,
      },
      {
        id: 'moonbow-hold',
        name: 'Private Table Inquiry',
        description:
          'Request seating for upcoming sunset or full-moon dates',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-olgas-livingstone',
    rank: 4,
    name: "Olga's – The Italian Corner",
    city: 'Livingstone',
    address: '20 Mokambo Rd, Livingstone',
    neighborhood: '20 Mokambo Rd',
    rating: 4.2,
    reviewCount: 725,
    cuisineLabel: 'Italian, Pizza',
    cuisines: ['Italian', 'Pizza', 'Vegetarian'],
    cuisineOrigins: ['Italian'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Pizza', 'Pasta', 'Salad', 'Desserts'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Families with Children', 'Groups', 'Couples'],
    features: ['Outdoor Seating', 'Takeout', 'Free Wi-Fi', 'Parking'],
    collectionIds: ['local-eats'],
    popularityScore: 94,
    shortDescription:
      'Beloved Livingstone Italian trattoria serving handmade pasta, wood-fired Parma ham pizza and classic Italian recipes in support of local hospitality training.',
    highlights: [
      'Handmade pasta & thin-crust wood-fired Parma ham pizza',
      'Warm restaurant interior & garden courtyard tables',
      'Supports local Livingstone youth hospitality training',
    ],
    featuredReview: {
      excerpt: 'Proper, wholesome well cooked Italian – pizza is probably...',
    },
    menuUrl: 'https://olgasproject.wordpress.com/',
    images: [
      '/src/assets/images/restaurants/olgas_dining.jpg',
      '/src/assets/images/restaurants/olgas_main.jpg',
    ],
    photoCaptions: [
      'Handmade pasta, wood-fired pizza and Parma ham pizza',
      "Restaurant interior at Olga's – The Italian Corner",
    ],
    coordinates: { lat: -17.8447, lng: 25.8575 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 08:00–22:30',
      weeklyIntervals: DAILY_INTERVAL(8 * 60, 22 * 60 + 30),
    },
    timeSlots: ['12:30', '18:00', '19:30', '20:30'],
    diningOptions: [
      {
        id: 'olgas-italian-dinner',
        name: 'Pizza & Handmade Pasta Estimate',
        description: 'Estimated per-guest Italian course + gelato or espresso',
        unitPrice: 26,
      },
      {
        id: 'olgas-hold',
        name: 'Trattoria Table Hold',
        description: 'Reserve your table at 20 Mokambo Rd; pay at venue',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-aurum-livingstone',
    rank: 5,
    name: 'Aurum Restaurant',
    city: 'Livingstone',
    address: '1174 Mosi-oa-Tunya Rd, Livingstone',
    neighborhood: '1174 Mosi-oa-Tunya Rd',
    rating: 4.6,
    reviewCount: 458,
    cuisineLabel: 'Indian, International',
    cuisines: ['Indian', 'International', 'Vegetarian'],
    cuisineOrigins: ['Indian', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Chicken Dishes', 'Beef', 'Fish', 'Salad'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly', 'Halal'],
    greatFor: ['Families with Children', 'Business Meetings', 'Groups'],
    features: ['Reservations', 'Full Bar', 'Takeout', 'Parking'],
    collectionIds: [],
    popularityScore: 93,
    shortDescription:
      'Refined Indian and continental kitchen in Livingstone (formerly The Golden Leaf) praised for chicken tikka, butter chicken, fresh naan and tandoor-grilled dishes.',
    highlights: [
      'Chicken tikka, butter chicken, fresh naan & tandoor specialties',
      'Savoury starters, curries & continental grill dishes',
      'Welcoming contemporary restaurant dining area',
    ],
    featuredReview: {
      excerpt: 'The Golden Leaf is one of the best Indian restaurants in Zambia.',
    },
    menuUrl: 'https://aurumlivingstone.com/',
    images: ['/src/assets/images/aurum_restaurant_1796475622391.jpg'],
    photoCaptions: [
      'Chicken tikka, butter chicken, naan, tandoor-grilled dishes & dining area',
    ],
    coordinates: { lat: -17.8572, lng: 25.8531 },
    schedule: {
      mode: 'clock',
      summary: 'Tue–Sun 12:00–22:15 · Mon Closed',
      weeklyIntervals: {
        0: [{ openMinutes: 12 * 60, closeMinutes: 22 * 60 + 15 }],
        1: [],
        2: [{ openMinutes: 12 * 60, closeMinutes: 22 * 60 + 15 }],
        3: [{ openMinutes: 12 * 60, closeMinutes: 22 * 60 + 15 }],
        4: [{ openMinutes: 12 * 60, closeMinutes: 22 * 60 + 15 }],
        5: [{ openMinutes: 12 * 60, closeMinutes: 22 * 60 + 15 }],
        6: [{ openMinutes: 12 * 60, closeMinutes: 22 * 60 + 15 }],
      },
    },
    timeSlots: ['12:30', '18:30', '19:30', '20:45'],
    diningOptions: [
      {
        id: 'aurum-hold',
        name: 'Table Reservation Request',
        description:
          'Reserve seating at 1174 Mosi-oa-Tunya Rd and order à la carte',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-sungani-livingstone',
    rank: 6,
    name: 'Sungani Restaurant',
    city: 'Livingstone',
    address: '1067/175, Livingstone, Zambia',
    neighborhood: 'Livingstone · Private Terrace',
    rating: 5.0,
    reviewCount: 7,
    cuisineLabel: 'African, Indigenous',
    cuisines: ['African', 'Indigenous', 'Fine Dining' as never].filter(
      (c): c is RestaurantCuisineFilter => c === 'African' || c === 'Indigenous'
    ),
    cuisineOrigins: ['Zambian'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Dinner'],
    dishes: ['Fish', 'Seafood', 'Local Zambian Dishes', 'Desserts'],
    priceCategory: '$$$$',
    priceTier: 'Fine Dining',
    dietaryRestrictions: ['Gluten-Free Options'],
    greatFor: ['Couples', 'Romantic Dining', 'Special Occasions', 'Fine Dining'],
    features: ['Reservations', 'Private Dining'],
    collectionIds: ['fine-dining'],
    popularityScore: 92,
    shortDescription:
      'Creative multi-course Zambian tasting experience led by Chef Sungani Phiri, showcasing indigenous ingredients in poetic fine-dining courses.',
    highlights: [
      'Poached Zambezi bream, cured crayfish & chibwantu pairings',
      'Lime and cucumber pre-dessert & creative tasting menu presentations',
      'Intimate reservation-only seasonal tasting menu',
    ],
    featuredReview: {
      excerpt: 'Michelin worthy experience.',
    },
    secondaryReviewExcerpt: 'Delicious tasting menu in a magical setting.',
    menuUrl: 'https://chefsungani.com/',
    images: ['/src/assets/images/livingstone_boma_dining_1796831954861.jpg'],
    photoCaptions: [
      'Illustrative dish visual: Poached Zambezi bream, cured crayfish, chibwantu & creative tasting menu',
    ],
    isIllustrativeVisual: true,
    coordinates: { lat: -17.8405, lng: 25.8622 },
    reservationRequired: true,
    schedule: {
      mode: 'unverified',
      summary: 'Reservation-only seasonal tasting seatings · Confirm availability at chefsungani.com',
      reservationNote: 'Advance reservation required',
    },
    timeSlots: ['18:30', '19:00', '19:30', '20:00'],
    diningOptions: [
      {
        id: 'sungani-tasting',
        name: 'Multi-Course Tasting Reservation Request',
        description: 'Request seasonal tasting menu seating at Sungani Restaurant',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-zest-bar-livingstone',
    rank: 7,
    name: 'Zest Bar and Restaurant',
    city: 'Livingstone',
    address: 'Mosi-oa-Tunya Rd, Livingstone',
    neighborhood: 'Mosi-oa-Tunya Rd',
    rating: 4.2,
    reviewCount: 109,
    cuisineLabel: 'African, Bar',
    cuisines: ['African', 'Bar', 'Steakhouse'],
    cuisineOrigins: ['Zambian', 'South African'],
    establishmentTypes: ['Restaurants', 'Bars & Pubs'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Beef', 'Steak Frites', 'Burger', 'Local Zambian Dishes', 'Desserts'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: [],
    greatFor: ['Groups', 'Families with Children', 'Solo Dining'],
    features: ['Full Bar', 'Outdoor Seating', 'Parking'],
    collectionIds: ['local-eats'],
    popularityScore: 89,
    shortDescription:
      'Welcoming Livingstone grill and bar along Mosi-oa-Tunya Road serving aged beef espetada, chimichurri game cuts, kudu dishes and homemade desserts.',
    highlights: [
      'Aged beef espetada with chimichurri sauce & kudu dishes',
      'Red velvet brownie & relaxed bar-restaurant setting',
      'Popular daytime lunch and evening drinks venue',
    ],
    featuredReview: {
      excerpt: 'The Kudu was amazing.',
    },
    secondaryReviewExcerpt: 'Really enjoyed my lunch! Great service and even better food!',
    images: ['/src/assets/images/chuma_grill_bar_1796475620780.jpg'],
    photoCaptions: [
      'Illustrative dish visual: Aged beef espetada, chimichurri sauce, kudu dishes & bar setting',
    ],
    isIllustrativeVisual: true,
    coordinates: { lat: -17.8516, lng: 25.8542 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 08:00–24:00',
      weeklyIntervals: DAILY_INTERVAL(8 * 60, 24 * 60),
    },
    timeSlots: ['12:30', '14:00', '19:00', '20:30'],
    diningOptions: [
      {
        id: 'zest-hold',
        name: 'Table Reservation Request',
        description: 'Reserve lunch or dinner seating at Zest Bar and Restaurant',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-sea-spice-livingstone',
    rank: 8,
    name: 'Sea Spice Zambia',
    city: 'Livingstone',
    address: '212 Mosi-oa-Tunya Rd, Livingstone',
    neighborhood: '212 Mosi-oa-Tunya Rd',
    rating: 4.9,
    reviewCount: 25,
    cuisineLabel: 'Seafood, Mediterranean',
    cuisines: ['Seafood', 'Mediterranean', 'Sushi'],
    cuisineOrigins: ['Mediterranean', 'Greek', 'Japanese'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Seafood', 'Fish', 'Sushi', 'Salad'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Couples', 'Groups', 'Families with Children'],
    features: ['Reservations', 'Takeout', 'Outdoor Seating'],
    collectionIds: ['top-restaurants'],
    popularityScore: 91,
    shortDescription:
      'Seafood and Mediterranean kitchen at 212 Mosi-oa-Tunya Road serving garlic-butter prawns, calamari, fresh sushi California rolls and vibrant Greek salads.',
    highlights: [
      'Fresh seafood, grilled prawns, calamari & California sushi rolls',
      'Crisp Greek salad & Mediterranean coastal platters',
      'Attentive service in central Livingstone',
    ],
    featuredReview: {
      excerpt: 'An extraordinary seafood meal.',
    },
    contactPhone: '+260 77 2620002',
    images: ['/src/assets/images/livingstone_garden_cafe_1796831955710.jpg'],
    photoCaptions: [
      'Illustrative dish visual: Fresh seafood, sushi California rolls, prawns, calamari & Greek salad',
    ],
    isIllustrativeVisual: true,
    coordinates: { lat: -17.8495, lng: 25.8551 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 11:00–22:30 (Confirm seasonal hours: +260 77 2620002)',
      weeklyIntervals: DAILY_INTERVAL(11 * 60, 22 * 60 + 30),
    },
    timeSlots: ['12:30', '14:00', '18:30', '20:00'],
    diningOptions: [
      {
        id: 'sea-spice-hold',
        name: 'Seafood Table Request',
        description: 'Reserve a table at 212 Mosi-oa-Tunya Rd; pay à la carte',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-waterfront-livingstone',
    rank: 9,
    name: 'Victoria Falls Waterfront Restaurant',
    city: 'Livingstone',
    address: 'Zambezi Riverbank, approx. 4 km upstream of Victoria Falls, Livingstone',
    neighborhood: 'Zambezi Riverbank · Riverside',
    rating: 4.3,
    reviewCount: 35,
    cuisineLabel: 'African, Pizza',
    cuisines: ['African', 'Pizza', 'International'],
    cuisineOrigins: ['Zambian', 'Italian'],
    establishmentTypes: ['Restaurants', 'Bars & Pubs'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Pizza', 'Beef', 'Fish', 'Local Zambian Dishes'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Families with Children', 'Groups', 'Couples'],
    features: ['Waterfront Dining', 'Scenic Views', 'Outdoor Seating', 'Full Bar', 'Parking'],
    collectionIds: ['local-eats'],
    popularityScore: 86,
    shortDescription:
      'Relaxed Zambezi riverfront deck restaurant featuring wood-fired Peppinos and Americano pizzas, grilled favourites and breezy river views.',
    highlights: [
      'Peppinos & Americano wood-fired pizza right on the river',
      'Open-air riverside deck seating & Zambezi views',
      'Breakfast, lunch & relaxed sunset dinner service',
    ],
    featuredReview: {
      excerpt: 'Stayed at the Waterfront and had a pizza night.',
    },
    secondaryReviewExcerpt: 'Food was to a good standard.',
    menuUrl: 'https://safpar.com/lodges/victoria-falls-waterfront/',
    images: ['/src/assets/images/hotels/13_victoria_falls_waterfront.webp'],
    photoCaptions: [
      'Waterfront deck seating, riverfront dining & Peppinos pizza setting',
    ],
    coordinates: { lat: -17.8825, lng: 25.8294 },
    schedule: {
      mode: 'unverified',
      summary: 'Daily lodge dining service · Confirm seasonal kitchen hours at Waterfront',
    },
    timeSlots: ['08:00', '12:30', '18:00', '19:30'],
    diningOptions: [
      {
        id: 'waterfront-hold',
        name: 'River Deck Table Hold',
        description: 'Request deck seating overlooking the Zambezi River',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-royal-livingstone-dining-room',
    rank: 10,
    name: 'The Royal Livingstone Dining Room',
    city: 'Livingstone',
    address: 'The Royal Livingstone Hotel by Anantara, Mosi-oa-Tunya Rd, Livingstone',
    neighborhood: 'Mosi-oa-Tunya National Park · Zambezi Shore',
    rating: 4.2,
    reviewCount: 114,
    cuisineLabel: 'International',
    cuisines: ['International', 'Steakhouse', 'Seafood'],
    cuisineOrigins: ['Other International Cuisines'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Sandwiches', 'Beef', 'Fish', 'Desserts'],
    priceCategory: '$$$$',
    priceTier: 'Fine Dining',
    dietaryRestrictions: ['Vegetarian Friendly', 'Gluten-Free Options'],
    greatFor: ['Couples', 'Romantic Dining', 'Special Occasions', 'Fine Dining', 'Business Meetings'],
    features: ['Waterfront Dining', 'Scenic Views', 'Full Bar', 'Reservations', 'Outdoor Seating', 'Wheelchair Accessible'],
    collectionIds: ['fine-dining'],
    popularityScore: 88,
    shortDescription:
      'Refined heritage dining room inside The Royal Livingstone Hotel offering club sandwiches, fine wines, premium meat cuts and riverside elegance.',
    highlights: [
      'Club sandwiches, curated wines & prime grilled meat dishes',
      'Elegant colonial-heritage dining room overlooking Zambezi lawns',
      'Ideal for sunset drinks and fine hotel dining',
    ],
    featuredReview: {
      excerpt: 'Sunset drinks, dining and enjoyable experiences at the Royal Livingstone.',
    },
    menuUrl: 'https://www.anantara.com/en/royal-livingstone/restaurants',
    images: ['/src/assets/images/hotels/45_royal_livingstone.jpg'],
    photoCaptions: [
      'Royal Livingstone Hotel dining atmosphere, lawns & riverside architecture',
    ],
    coordinates: { lat: -17.9162, lng: 25.8511 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 07:00–22:30 (Breakfast, Lunch, Afternoon Tea & Dinner)',
      weeklyIntervals: DAILY_INTERVAL(7 * 60, 22 * 60 + 30),
    },
    timeSlots: ['12:30', '15:30', '18:30', '20:00'],
    diningOptions: [
      {
        id: 'royal-dining-hold',
        name: 'Dining Room Reservation Request',
        description: 'Request dining room or veranda table at The Royal Livingstone',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-royal-livingstone-express',
    rank: 11,
    name: 'The Royal Livingstone Express',
    city: 'Livingstone',
    address: 'Departs from The Royal Livingstone Hotel / Bushtracks Station, Mosi-oa-Tunya Rd, Livingstone',
    neighborhood: 'Mosi-oa-Tunya Corridor · Historic Rail',
    rating: 4.3,
    reviewCount: 77,
    cuisineLabel: 'International',
    cuisines: ['International'],
    cuisineOrigins: ['Other International Cuisines'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Dinner'],
    dishes: ['Beef', 'Fish', 'Salad', 'Desserts'],
    priceCategory: '$$$$',
    priceTier: 'Fine Dining',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Special Occasions', 'Romantic Dining', 'Couples', 'Fine Dining'],
    features: ['Scenic Views', 'Reservations', 'Full Bar', 'Private Dining'],
    collectionIds: ['fine-dining'],
    popularityScore: 87,
    shortDescription:
      'Restored steam-train dining carriage journey through Mosi-oa-Tunya National Park onto Victoria Falls Bridge with guided commentary and multi-course dinner.',
    highlights: [
      'Historic steam locomotive & vintage dining carriage journey',
      'Multi-course gourmet onboard dinner & guided commentary',
      'Celebratory sunset stop overlooking Victoria Falls Bridge',
    ],
    featuredReview: {
      excerpt: 'Historic train journey, commentary and memorable onboard dining experience.',
    },
    menuUrl: 'https://www.bushtracksafrica.com/',
    images: ['/src/assets/images/royal_livingstone_express_1796089527659.jpg'],
    photoCaptions: [
      'Royal Livingstone Express steam train & vintage dining carriage experience',
    ],
    coordinates: { lat: -17.9114, lng: 25.8555 },
    reservationRequired: true,
    schedule: {
      mode: 'scheduled',
      summary: 'Wed & Sat scheduled evening departures (Summer 16:30 / Winter 15:45 · Reservation required)',
      reservationNote: 'Runs Wed & Sat · Advance reservation required',
      weeklyIntervals: {
        0: [],
        1: [],
        2: [],
        3: [{ openMinutes: 15 * 60 + 45, closeMinutes: 20 * 60 + 30 }],
        4: [],
        5: [],
        6: [{ openMinutes: 15 * 60 + 45, closeMinutes: 20 * 60 + 30 }],
      },
    },
    timeSlots: ['15:45', '16:30'],
    diningOptions: [
      {
        id: 'express-dinner-hold',
        name: 'Dining Carriage Booking Inquiry',
        description: 'Request seats for upcoming Wed/Sat Royal Livingstone Express departure',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-old-farm-house-livingstone',
    rank: 12,
    name: 'The Old Farm House',
    city: 'Livingstone',
    address: 'Sichango Rd (Plot 1942/L), Livingstone',
    neighborhood: 'Sichango Rd · Garden Grill',
    rating: 4.6,
    reviewCount: 54,
    cuisineLabel: 'Steakhouse, International',
    cuisines: ['Steakhouse', 'International', 'Bar'],
    cuisineOrigins: ['South African', 'British', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Bars & Pubs'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Beef', 'Chicken Dishes', 'Burger', 'Steak Frites'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: [],
    greatFor: ['Families with Children', 'Groups', 'Couples'],
    features: ['Outdoor Seating', 'Full Bar', 'Parking'],
    collectionIds: ['local-eats'],
    popularityScore: 86,
    shortDescription:
      'Rustic steakhouse and open-flame garden grill on Sichango Road celebrated for steaks, lamb skewers, pork chops, roast chicken and hearty burgers.',
    highlights: [
      'Signature lamb-skewered appetizer, grilled steaks & pork chops',
      'Open-flame chicken, burgers & farmhouse sides',
      'Relaxed country garden exterior and boma-style seating',
    ],
    featuredReview: {
      excerpt: 'Especially recommend the lamb-skewered lamb appetizer, the pork chops, steak.',
    },
    secondaryReviewExcerpt: 'Still a great place.',
    images: ['/src/assets/images/restaurants/lusaka/grandaddys_grill.jpg'],
    photoCaptions: [
      'Illustrative dish visual: Flame-grilled steak, lamb skewers, pork chops & garden dining',
    ],
    isIllustrativeVisual: true,
    coordinates: { lat: -17.8568, lng: 25.8398 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 08:00–22:30',
      weeklyIntervals: DAILY_INTERVAL(8 * 60, 22 * 60 + 30),
    },
    timeSlots: ['12:30', '18:00', '19:30', '20:30'],
    diningOptions: [
      {
        id: 'old-farm-house-hold',
        name: 'Garden Grill Table Hold',
        description: 'Reserve steakhouse seating on Sichango Rd',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-avani-poolside-livingstone',
    rank: 13,
    name: 'AVANI Victoria Falls Poolside Bar & Grill',
    city: 'Livingstone',
    address: 'Avani Victoria Falls Resort, Mosi-oa-Tunya Rd, Livingstone',
    neighborhood: 'Avani Resort · Mosi-oa-Tunya Rd',
    rating: 4.2,
    reviewCount: 178,
    cuisineLabel: 'African, Bar',
    cuisines: ['African', 'Bar', 'Pizza', 'International'],
    cuisineOrigins: ['Zambian', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Bars & Pubs'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Pizza', 'Fish', 'Salad', 'Desserts', 'Local Zambian Dishes'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Families with Children', 'Groups', 'Couples'],
    features: ['Outdoor Seating', 'Full Bar', 'Buffet', 'Wheelchair Accessible', 'Parking'],
    collectionIds: ['local-eats'],
    popularityScore: 85,
    shortDescription:
      'Resort poolside dining terrace and grill at Avani Victoria Falls offering full breakfasts, wood-fired pizzas, salmon, soups, desserts and local dishes.',
    highlights: [
      'Full breakfast, grilled salmon, wood-fired pizzas & soups',
      'Local Zambian dishes alongside international resort favourites',
      'Breezy poolside terrace steps from Victoria Falls entrance',
    ],
    featuredReview: {
      excerpt: 'We have had a number of excellent meals at the Avani Victoria Falls Poolside.',
    },
    secondaryReviewExcerpt: 'Their pizzas are great.',
    menuUrl: 'https://www.avanihotels.com/en/victoria-falls/restaurants',
    images: ['/src/assets/images/hotels/40_avani_victoria_falls.jpg'],
    photoCaptions: [
      'Avani Victoria Falls Resort poolside bar, terrace & dining grounds',
    ],
    coordinates: { lat: -17.9138, lng: 25.8548 },
    schedule: {
      mode: 'unverified',
      summary: 'Resort breakfast, poolside terrace (10:30–22:00) & dinner · Confirm daily hours at resort',
    },
    timeSlots: ['08:30', '12:30', '16:00', '19:30'],
    diningOptions: [
      {
        id: 'avani-poolside-hold',
        name: 'Poolside Terrace Table Request',
        description: 'Request poolside dining or grill seating at Avani Resort',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-old-drift-livingstone',
    rank: 14,
    name: 'The Old Drift Restaurant',
    city: 'Livingstone',
    address: 'The Royal Livingstone Victoria Falls Zambia Hotel by Anantara, Mosi-oa-Tunya Rd, Livingstone',
    neighborhood: 'The Royal Livingstone Hotel · Zambezi Shore',
    rating: 4.7,
    reviewCount: 6,
    cuisineLabel: 'African, European',
    cuisines: ['African', 'European', 'International'],
    cuisineOrigins: ['Zambian', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Beef', 'Fish', 'Salad', 'Desserts'],
    priceCategory: '$$$$',
    priceTier: 'Fine Dining',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Couples', 'Romantic Dining', 'Special Occasions', 'Fine Dining'],
    features: ['Reservations', 'Scenic Views', 'Full Bar', 'Wheelchair Accessible'],
    collectionIds: ['fine-dining'],
    popularityScore: 84,
    shortDescription:
      'Signature fine-dining restaurant inside The Royal Livingstone Hotel presenting refined African and European dishes in a classic riverside setting.',
    highlights: [
      'Elegant dining tables & fine-dining presentation',
      'Breakfast, lunch & multi-course evening dining menus',
      'Located inside The Royal Livingstone by Anantara',
    ],
    featuredReview: {
      excerpt: 'Great fine dining experience!',
    },
    secondaryReviewExcerpt: 'A beautiful dining experience.',
    menuUrl: 'https://www.anantara.com/en/royal-livingstone/restaurants/the-old-drift-restaurant',
    images: ['/src/assets/images/dining_lusaka_terrace_1795960069457.jpg'],
    photoCaptions: [
      'Restaurant setting, elegant dining tables and fine-dining dishes',
    ],
    coordinates: { lat: -17.9168, lng: 25.8519 },
    schedule: {
      mode: 'unverified',
      summary: 'Breakfast 07:00–10:30 · Lunch 12:00–15:00 · Dinner 18:30–22:00 (Confirm with Anantara)',
    },
    timeSlots: ['08:00', '12:30', '18:30', '20:00'],
    diningOptions: [
      {
        id: 'old-drift-hold',
        name: 'Fine Dining Table Request',
        description: 'Request dining table at The Old Drift Restaurant',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-jollyboys-backpackers-livingstone',
    rank: 15,
    name: 'Jollyboys Backpackers',
    city: 'Livingstone',
    address: '34 Kanyanta Rd, Livingstone',
    neighborhood: '34 Kanyanta Rd · Town Centre',
    rating: 4.2,
    reviewCount: 56,
    cuisineLabel: 'Bar, Pub',
    cuisines: ['Bar', 'Pub', 'Pizza'],
    cuisineOrigins: ['Zambian', 'Other International Cuisines'],
    establishmentTypes: ['Bars & Pubs'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Burger', 'Pizza', 'Sandwiches', 'Local Zambian Dishes'],
    priceCategory: '$',
    priceTier: 'Cheap Eats',
    dietaryRestrictions: ['Vegetarian Friendly', 'Vegan Options'],
    greatFor: ['Groups', 'Solo Dining'],
    features: ['Outdoor Seating', 'Full Bar', 'Free Wi-Fi'],
    collectionIds: ['budget-friendly-bites'],
    popularityScore: 83,
    classificationNote: 'Backpackers establishment with a bar & social dining area',
    shortDescription:
      'Long-running Livingstone backpackers establishment featuring a lively outdoor bar, budget-friendly meals, cold drinks and communal traveler dining.',
    highlights: [
      'Backpackers bar with affordable meals & traveler-friendly drinks',
      'Shaded outdoor seating & social courtyard atmosphere',
      'Central location at 34 Kanyanta Road',
    ],
    featuredReview: {
      excerpt: 'I stayed in a reasonable small room with mosquito nets.',
    },
    secondaryReviewExcerpt: 'I wouldn’t hesitate in recommending Jollyboys.',
    images: ['/src/assets/images/hotels/11_jollyboys_backpackers.jpg'],
    photoCaptions: [
      'Backpackers bar, outdoor seating & social dining atmosphere at Jollyboys',
    ],
    coordinates: { lat: -17.8452, lng: 25.8629 },
    schedule: {
      mode: 'unverified',
      summary: '24-hour hostel reception · Daily bar & social dining hours vary',
    },
    timeSlots: ['09:00', '13:00', '18:00', '20:00'],
    diningOptions: [
      {
        id: 'jollyboys-bar-hold',
        name: 'Bar & Courtyard Visit',
        description: 'Walk-in backpackers bar & kitchen on Kanyanta Rd',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-flavours-pub-grill-livingstone',
    rank: 16,
    name: 'Flavours Pub and Grill Livingstone',
    city: 'Livingstone',
    address: 'Plot 48, Mosi-oa-Tunya Rd, Livingstone CBD',
    neighborhood: 'Plot 48 · Mosi-oa-Tunya Rd',
    rating: 3.7,
    reviewCount: 55,
    cuisineLabel: 'Italian, American',
    cuisines: ['Italian', 'Bar', 'Pub', 'International'],
    cuisineOrigins: ['Italian', 'American'],
    establishmentTypes: ['Restaurants', 'Bars & Pubs'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Chicken Dishes', 'Beef', 'Pasta', 'Burger and Fries'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: [],
    greatFor: ['Groups', 'Solo Dining'],
    features: ['Full Bar', 'Outdoor Seating', 'Takeout'],
    collectionIds: [],
    popularityScore: 79,
    shortDescription:
      'Casual pub and grill in central Livingstone known for hearty chicken stir-fry, beef lasagna, generous portions and affordable bar drinks.',
    highlights: [
      'Hearty chicken stir-fry & baked beef lasagna',
      'Pub and grill exterior with generous food portions',
      'Casual drinks & late-evening social setting',
    ],
    featuredReview: {
      excerpt: 'Good food, large portions and cheap drinks.',
    },
    images: ['/src/assets/images/restaurants/lusaka/harrys_grill_food.jpg'],
    photoCaptions: [
      'Chicken stir-fry, beef lasagna, pub and grill exterior and generous portions',
    ],
    coordinates: { lat: -17.8473, lng: 25.8559 },
    schedule: {
      mode: 'unverified',
      summary: 'Mon–Fri 16:00–23:30 · Sat 12:00–23:30 · Sun 12:00–22:00 (Confirm locally)',
    },
    timeSlots: ['16:30', '18:30', '20:00', '21:30'],
    diningOptions: [
      {
        id: 'flavours-pub-hold',
        name: 'Pub Table Request',
        description: 'Reserve grill seating at Plot 48 Mosi-oa-Tunya Rd',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-mukuni-boma-livingstone',
    rank: 17,
    name: 'Mukuni Boma',
    city: 'Livingstone',
    address: 'Avani Victoria Falls Resort, Mosi-oa-Tunya Rd, Livingstone',
    neighborhood: 'Avani Resort · Mosi-oa-Tunya Rd',
    rating: 4.2,
    reviewCount: 5,
    cuisineLabel: 'African, Barbecue',
    cuisines: ['African', 'Barbecue'],
    cuisineOrigins: ['Zambian'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Dinner'],
    dishes: ['Beef', 'Chicken Dishes', 'Local Zambian Dishes'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Groups', 'Families with Children', 'Celebrations'],
    features: ['Outdoor Seating', 'Buffet', 'Live Music', 'Reservations', 'Full Bar'],
    collectionIds: ['local-eats'],
    popularityScore: 82,
    shortDescription:
      'Open-air cultural boma dinner featuring authentic African dishes, sizzling live cooking stations, traditional drumming and energetic group hospitality.',
    highlights: [
      'Authentic African dining & open-fire live cooking stations',
      'Traditional drumming & cultural entertainment',
      'Dedicated boma dining setup for evenings and group events',
    ],
    featuredReview: {
      excerpt: 'Lovely experience.',
    },
    secondaryReviewExcerpt: 'A lively experience.',
    images: ['/src/assets/images/livingstone_boma_dining_1796831954861.jpg'],
    photoCaptions: [
      'Authentic African dining, live cooking stations, traditional entertainment & boma setup',
    ],
    coordinates: { lat: -17.9145, lng: 25.8542 },
    schedule: {
      mode: 'clock',
      summary: 'Tue, Thu & Sat 18:30–22:30 (Reservation recommended)',
      weeklyIntervals: {
        0: [],
        1: [],
        2: [{ openMinutes: 18 * 60 + 30, closeMinutes: 22 * 60 + 30 }],
        3: [],
        4: [{ openMinutes: 18 * 60 + 30, closeMinutes: 22 * 60 + 30 }],
        5: [],
        6: [{ openMinutes: 18 * 60 + 30, closeMinutes: 22 * 60 + 30 }],
      },
    },
    timeSlots: ['18:30', '19:00', '19:30', '20:00'],
    diningOptions: [
      {
        id: 'mukuni-boma-hold',
        name: 'Boma Evening Table Request',
        description: 'Request Tue/Thu/Sat evening boma seating at Avani',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-mwirys-livingstone',
    rank: 18,
    name: 'Mwirys Zambian Dishes and Cooking School',
    city: 'Livingstone',
    address: 'Dambwa Market area, Livingstone',
    neighborhood: 'Dambwa Market Area',
    rating: 4.7,
    reviewCount: 14,
    cuisineLabel: 'African',
    cuisines: ['African', 'Vegetarian', 'Healthy Food'],
    cuisineOrigins: ['Zambian'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Local Zambian Dishes', 'Chicken Dishes', 'Beef', 'Salad'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly', 'Vegan Options'],
    greatFor: ['Couples', 'Groups', 'Solo Dining', 'Families with Children'],
    features: ['Reservations', 'Private Dining'],
    collectionIds: ['local-eats'],
    popularityScore: 84,
    shortDescription:
      'Hands-on Zambian culinary school and home-cooked feast near Dambwa Market showcasing traditional local staples, market produce and vegan-friendly options.',
    highlights: [
      'Traditional Zambian dishes, fresh market ingredients & local fruits',
      'Interactive cooking activities & full Zambian feast',
      'Warm hospitality catering effortlessly to vegetarian & vegan guests',
    ],
    featuredReview: {
      excerpt: 'Henry catered for vegan no problem.',
    },
    secondaryReviewExcerpt: 'A taste of the good local food of Zambia!',
    images: ['/src/assets/images/zambia_traditional_cooking_class_1796160413608.jpg'],
    photoCaptions: [
      'Traditional Zambian dishes, local fruits, Zambian feast & cooking activities',
    ],
    coordinates: { lat: -17.8396, lng: 25.8442 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 10:00–22:00 (Advance booking recommended)',
      weeklyIntervals: DAILY_INTERVAL(10 * 60, 22 * 60),
    },
    timeSlots: ['11:00', '13:00', '17:00', '19:00'],
    diningOptions: [
      {
        id: 'mwirys-feast-hold',
        name: 'Cooking & Feast Reservation Request',
        description: 'Request traditional Zambian meal or hands-on cooking session',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-kalai-livingstone',
    rank: 19,
    name: 'The Kalai Restaurant',
    city: 'Livingstone',
    address: 'The David Livingstone Safari Lodge & Spa, Riverside Dr (off Sichango Rd), Livingstone',
    neighborhood: 'Riverside Dr · Zambezi Riverfront',
    rating: 3.6,
    reviewCount: 7,
    cuisineLabel: 'African, European',
    cuisines: ['African', 'European', 'International'],
    cuisineOrigins: ['Zambian', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Breakfast', 'Dinner'],
    dishes: ['Beef', 'Fish', 'Local Zambian Dishes', 'Desserts'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Families with Children', 'Groups', 'Couples'],
    features: ['Waterfront Dining', 'Scenic Views', 'Outdoor Seating', 'Full Bar', 'Parking'],
    collectionIds: [],
    popularityScore: 76,
    shortDescription:
      'Upstairs riverside restaurant inside The David Livingstone Safari Lodge & Spa featuring scenic Zambezi vistas and indoor-outdoor resort dining.',
    highlights: [
      'Riverside resort dining setting overlooking the Zambezi',
      'African & European breakfast and evening menus',
      'Upper-level veranda inside David Livingstone Safari Lodge & Spa',
    ],
    featuredReview: {
      excerpt: 'It is a nice resort on a bank of the Zambezi river. Lovely...',
    },
    secondaryReviewExcerpt: 'Worst Service in my life.',
    images: ['/src/assets/images/hotels/22_david_livingstone.webp'],
    photoCaptions: [
      'Riverside resort setting at The David Livingstone Safari Lodge & Spa',
    ],
    coordinates: { lat: -17.8878, lng: 25.8221 },
    schedule: {
      mode: 'unverified',
      summary: 'Resort breakfast & evening service · Confirm daily hours at lodge front desk',
    },
    timeSlots: ['08:00', '18:30', '19:30', '20:30'],
    diningOptions: [
      {
        id: 'kalai-hold',
        name: 'Riverside Lodge Table Request',
        description: 'Request dining table at The Kalai Restaurant',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-nomads-rest-livingstone',
    rank: 20,
    name: "Nomad's Rest – Cafe and Bistro",
    city: 'Livingstone',
    address: '217 Mosi-oa-Tunya Rd, Livingstone',
    neighborhood: '217 Mosi-oa-Tunya Rd',
    rating: 5.0,
    reviewCount: 8,
    cuisineLabel: 'Cafe, International',
    cuisines: ['Café', 'International', 'Healthy Food'],
    cuisineOrigins: ['Mediterranean', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Coffee & Tea', 'Bakeries'],
    mealTypes: ['Breakfast', 'Brunch', 'Lunch', 'Dinner'],
    dishes: ['Salad', 'Sandwiches', 'Desserts'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Couples', 'Solo Dining', 'Groups'],
    features: ['Outdoor Seating', 'Free Wi-Fi', 'Full Bar', 'Takeout'],
    collectionIds: ['local-eats'],
    popularityScore: 86,
    shortDescription:
      'Cozy Livingstone café and bistro serving specialty coffee, morning breakfasts, flaky pastries, shareable platters, Greek salads, cheesecakes and cocktails.',
    highlights: [
      'Fresh breakfast plates, specialty coffee & artisan pastries',
      'Sharing platters, Greek salad, creamy cheesecake & cocktails',
      'Praised by travelers as a central Mosi-oa-Tunya hidden gem',
    ],
    featuredReview: {
      excerpt: "The hidden gem everyone's talking about.",
    },
    secondaryReviewExcerpt: 'Amazing food!',
    images: ['/src/assets/images/livingstone_garden_cafe_1796831955710.jpg'],
    photoCaptions: [
      'Illustrative dish visual: Coffee, pastries, Greek salad platter & cheesecake',
    ],
    isIllustrativeVisual: true,
    coordinates: { lat: -17.8491, lng: 25.8554 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 07:30–22:00',
      weeklyIntervals: DAILY_INTERVAL(7 * 60 + 30, 22 * 60),
    },
    timeSlots: ['09:00', '12:30', '16:00', '19:00'],
    diningOptions: [
      {
        id: 'nomads-rest-hold',
        name: 'Bistro Table Request',
        description: "Reserve café or bistro table at Nomad's Rest",
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-kubu-livingstone',
    rank: 21,
    name: 'Kubu',
    city: 'Livingstone',
    address: 'The Royal Livingstone Hotel, Mosi-oa-Tunya Rd, Livingstone',
    neighborhood: 'The Royal Livingstone · River Deck',
    rating: 5.0,
    reviewCount: 1,
    cuisineLabel: 'Bars & Pubs, International',
    cuisines: ['Bar', 'Pub', 'International', 'Seafood'],
    cuisineOrigins: ['Zambian', 'British', 'Other International Cuisines'],
    establishmentTypes: ['Bars & Pubs', 'Restaurants'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Fish', 'Seafood', 'Beef', 'Local Zambian Dishes'],
    priceCategory: null,
    priceTier: null,
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Couples', 'Groups', 'Celebrations'],
    features: ['Waterfront Dining', 'Scenic Views', 'Outdoor Seating', 'Full Bar'],
    collectionIds: [],
    popularityScore: 80,
    shortDescription:
      'Riverside bar and open-air terrace overlooking the Zambezi at The Royal Livingstone serving fish and chips, fresh bream, grilled platters and sunset cocktails.',
    highlights: [
      'Zambezi sunset dining & outdoor garden seating by the river',
      'Fish and chips, fresh Zambezi bream & mixed grill platters',
      'Full cocktail bar with river-breeze lounge seating',
    ],
    images: ['/src/assets/images/restaurants/elephant_cafe_deck.jpg'],
    photoCaptions: [
      'Zambezi sunset dining, riverside restaurant, fish and chips, bream, cocktails & garden seating',
    ],
    coordinates: { lat: -17.9175, lng: 25.8505 },
    schedule: {
      mode: 'unverified',
      summary: 'Bar 11:00–22:00 · Dinner 18:30–22:00 (Confirm seasonal hours with hotel)',
    },
    timeSlots: ['16:30', '18:00', '19:30', '20:30'],
    diningOptions: [
      {
        id: 'kubu-deck-hold',
        name: 'River Terrace Seating Inquiry',
        description: 'Request sunset or dinner table at Kubu riverside deck',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-flavours-of-india-livingstone',
    rank: 22,
    name: 'Flavours of India',
    city: 'Livingstone',
    address: 'Mosi-oa-Tunya Rd (near Livingstone CBD), Livingstone',
    neighborhood: 'Near Livingstone CBD · Mosi-oa-Tunya Rd',
    rating: 3.6,
    reviewCount: 40,
    cuisineLabel: 'Indian',
    cuisines: ['Indian', 'Vegetarian'],
    cuisineOrigins: ['Indian'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Chicken Dishes', 'Beef', 'Salad'],
    priceCategory: null,
    priceTier: null,
    dietaryRestrictions: ['Vegetarian Friendly', 'Halal'],
    greatFor: ['Families with Children', 'Groups'],
    features: ['Takeout', 'Parking'],
    collectionIds: [],
    popularityScore: 75,
    shortDescription:
      'Central Livingstone Indian dining room near the CBD serving traditional curries, spiced masala mains and freshly prepared Indian breads.',
    highlights: [
      'Convenient location near Livingstone Central Business District',
      'Classic North & South Indian dining menu',
      'Indoor dining area and casual meal service',
    ],
    featuredReview: {
      excerpt: 'Located near Livingstone CBD offering traditional Indian dining.',
    },
    images: ['/src/assets/images/restaurants/lusaka/copper_pot_curry.jpg'],
    photoCaptions: ['Indian meals, restaurant interior and exterior near CBD'],
    coordinates: { lat: -17.8464, lng: 25.8567 },
    schedule: {
      mode: 'unverified',
      summary: 'Lunch & dinner service · Operating hours unverified locally',
    },
    timeSlots: ['12:30', '14:00', '18:30', '20:00'],
    diningOptions: [
      {
        id: 'flavours-india-hold',
        name: 'Dining Room Table Request',
        description: 'Price category unlisted; inquire and order à la carte at venue',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-mango-tree-cafe-livingstone',
    rank: 23,
    name: 'The Mango Tree Cafe',
    city: 'Livingstone',
    address: 'Plot 239 Industrial Rd, Dambwa Central, Livingstone',
    neighborhood: 'Dambwa Central · Plot 239 Industrial Rd',
    rating: 4.2,
    reviewCount: 23,
    cuisineLabel: 'Cafe',
    cuisines: ['Café', 'International'],
    cuisineOrigins: ['Zambian', 'Other International Cuisines'],
    establishmentTypes: ['Coffee & Tea', 'Restaurants'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Burger', 'Chicken Dishes', 'Sandwiches', 'Desserts'],
    priceCategory: null,
    priceTier: null,
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Families with Children', 'Solo Dining', 'Couples'],
    features: ['Outdoor Seating', 'Free Wi-Fi', 'Parking'],
    collectionIds: ['local-eats'],
    popularityScore: 78,
    shortDescription:
      'Quiet garden café on Industrial Road serving chicken burgers, iced coffee, mochaccinos and home-cooked meals with outdoor seating and a children’s play area.',
    highlights: [
      'Chicken burger, iced coffee & chilled mochaccino',
      'Shaded garden outdoor seating & dedicated children’s play area',
      'Peaceful daytime and evening neighborhood café atmosphere',
    ],
    featuredReview: {
      excerpt: 'If you want to enjoy your dinner/lunch in a quiet and friendly place...',
    },
    secondaryReviewExcerpt: 'Heart warming food.',
    images: ['/src/assets/images/livingstone_garden_cafe_1796831955710.jpg'],
    photoCaptions: [
      "Chicken burger, iced coffee, mochaccino, outdoor seating & children's garden play area",
    ],
    coordinates: { lat: -17.8421, lng: 25.8479 },
    schedule: {
      mode: 'unverified',
      summary: 'Daily 07:00–21:00 (Confirm seasonal hours locally)',
    },
    timeSlots: ['09:00', '12:30', '15:30', '19:00'],
    diningOptions: [
      {
        id: 'mango-tree-hold',
        name: 'Garden Café Table Request',
        description: 'Reserve garden seating at Plot 239 Industrial Rd',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-slo-lounge-livingstone',
    rank: 24,
    name: "S'lo Lounge",
    city: 'Livingstone',
    address: '1147 Mosi-oa-Tunya Rd, Livingstone',
    neighborhood: '1147 Mosi-oa-Tunya Rd',
    rating: 5.0,
    reviewCount: 2,
    cuisineLabel: 'African',
    cuisines: ['African', 'Bar', 'Fusion'],
    cuisineOrigins: ['Zambian'],
    establishmentTypes: ['Restaurants', 'Bars & Pubs'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Beef', 'Chicken Dishes', 'Local Zambian Dishes'],
    priceCategory: null,
    priceTier: null,
    dietaryRestrictions: [],
    greatFor: ['Couples', 'Groups', 'Celebrations'],
    features: ['Full Bar', 'Outdoor Seating', 'Live Music'],
    collectionIds: [],
    popularityScore: 81,
    shortDescription:
      'Contemporary Afro-bistro and lounge on Mosi-oa-Tunya Road pairing modern African dishes with relaxed evening bistro vibes.',
    highlights: [
      'Styled lounge interior & contemporary plated food presentation',
      'Relaxed evening bistro vibes in central Livingstone',
      'African grill & shared lounge dining setup',
    ],
    featuredReview: {
      excerpt: 'Bistro vibes in Livingstone.',
    },
    images: ['/src/assets/images/restaurants/lusaka/mint_lounge_1.jpg'],
    photoCaptions: ['Lounge interior, dining setup and modern bistro food presentation'],
    coordinates: { lat: -17.8561, lng: 25.8535 },
    schedule: {
      mode: 'clock',
      summary: 'Tue–Sun 10:00–22:30 · Mon Closed',
      weeklyIntervals: {
        0: [{ openMinutes: 10 * 60, closeMinutes: 22 * 60 + 30 }],
        1: [],
        2: [{ openMinutes: 10 * 60, closeMinutes: 22 * 60 + 30 }],
        3: [{ openMinutes: 10 * 60, closeMinutes: 22 * 60 + 30 }],
        4: [{ openMinutes: 10 * 60, closeMinutes: 22 * 60 + 30 }],
        5: [{ openMinutes: 10 * 60, closeMinutes: 22 * 60 + 30 }],
        6: [{ openMinutes: 10 * 60, closeMinutes: 22 * 60 + 30 }],
      },
    },
    timeSlots: ['12:30', '17:30', '19:30', '21:00'],
    diningOptions: [
      {
        id: 'slo-lounge-hold',
        name: 'Lounge Table Request',
        description: "Request table seating at S'lo Lounge, 1147 Mosi-oa-Tunya Rd",
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-mazza-cafe-livingstone',
    rank: 25,
    name: 'Mazza Cafe',
    city: 'Livingstone',
    address: 'Livingstone, Zambia',
    neighborhood: 'Livingstone',
    rating: 5.0,
    reviewCount: 4,
    cuisineLabel: 'Cafe',
    cuisines: ['Café'],
    cuisineOrigins: ['Other International Cuisines'],
    establishmentTypes: ['Coffee & Tea', 'Dessert', 'Bakeries'],
    mealTypes: ['Breakfast', 'Brunch', 'Lunch'],
    dishes: ['Desserts', 'Sandwiches'],
    priceCategory: null,
    priceTier: null,
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Couples', 'Solo Dining', 'Families with Children'],
    features: ['Takeout'],
    collectionIds: [],
    popularityScore: 77,
    shortDescription:
      'Boutique dessert and espresso spot in Livingstone celebrated by guests for freshly baked cakes, sweet treats and warm café hospitality.',
    highlights: [
      'Freshly baked cakes, plated desserts & barista coffee',
      'Bright, welcoming café interior',
      'Top-rated destination for sweet treats in Livingstone',
    ],
    featuredReview: {
      excerpt: 'Lovely place, great desserts!',
    },
    secondaryReviewExcerpt: 'Best cakes and desserts!',
    images: ['/src/assets/images/restaurants/lusaka/zambean_coffee.jpg'],
    photoCaptions: ['Cakes, desserts, coffee and Mazza Cafe interior'],
    coordinates: { lat: -17.8479, lng: 25.8594 },
    schedule: {
      mode: 'unverified',
      summary: 'Operating hours not publicly listed · Confirm locally before visiting',
    },
    timeSlots: ['09:30', '11:30', '14:30', '16:00'],
    diningOptions: [
      {
        id: 'mazza-cafe-hold',
        name: 'Café Visit Inquiry',
        description: 'Walk-in cakes, desserts and espresso service in Livingstone',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-green-tree-lodge-livingstone',
    rank: 26,
    name: 'Green Tree Lodge',
    city: 'Livingstone',
    address: '2015 Kombe Dr, Falls View, Livingstone',
    neighborhood: '2015 Kombe Dr · Falls View',
    rating: 4.9,
    reviewCount: 21,
    cuisineLabel: 'African, European',
    cuisines: ['African', 'European'],
    cuisineOrigins: ['Zambian', 'Other International Cuisines'],
    establishmentTypes: ['Restaurants'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Pasta', 'Beef', 'Local Zambian Dishes', 'Salad'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Couples', 'Families with Children'],
    features: ['Outdoor Seating', 'Parking', 'Free Wi-Fi'],
    collectionIds: [],
    popularityScore: 82,
    classificationNote: 'Lodge with dining facilities',
    shortDescription:
      'Tranquil Falls View lodge with dedicated guest dining facilities serving freshly cooked breakfasts, pasta dishes and European-African dinners beside the pool.',
    highlights: [
      'Lodge restaurant serving fresh breakfasts, pasta & evening meals',
      'Shaded poolside patio & relaxed outdoor garden dining',
      'Intimate lodge hospitality on Kombe Drive',
    ],
    featuredReview: {
      excerpt: 'Operated by Andrew, the Lodge is a slice of heaven with its chalets, pool, and...',
    },
    images: ['/src/assets/images/chililabombwe_dining_courtyard_1796488116980.jpg'],
    photoCaptions: ['Lodge restaurant, breakfast, pasta, pool area & outdoor dining'],
    coordinates: { lat: -17.8615, lng: 25.8648 },
    schedule: {
      mode: 'unverified',
      summary: 'Lodge dining facilities open daily · Confirm non-resident meal booking times',
    },
    timeSlots: ['08:00', '12:30', '18:30', '19:30'],
    diningOptions: [
      {
        id: 'green-tree-hold',
        name: 'Lodge Dining Inquiry',
        description: 'Request breakfast or dinner seating at Green Tree Lodge',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-sweet-salty-cafe-livingstone',
    rank: 27,
    name: 'Sweet & Salty Cafe',
    city: 'Livingstone',
    address: 'Mosi-oa-Tunya Rd, Livingstone',
    neighborhood: 'Mosi-oa-Tunya Rd',
    rating: 4.3,
    reviewCount: 7,
    cuisineLabel: 'Cafe, Fast Food',
    cuisines: ['Café', 'Fast Food'],
    cuisineOrigins: ['Other International Cuisines'],
    establishmentTypes: ['Quick Bites', 'Coffee & Tea', 'Dessert'],
    mealTypes: ['Breakfast', 'Brunch', 'Lunch'],
    dishes: ['Desserts', 'Chicken Dishes', 'Sandwiches'],
    priceCategory: '$',
    priceTier: 'Cheap Eats',
    dietaryRestrictions: [],
    greatFor: ['Families with Children', 'Solo Dining', 'Groups'],
    features: ['Takeout'],
    collectionIds: ['budget-friendly-bites'],
    popularityScore: 76,
    shortDescription:
      'Casual Livingstone waffle house and café popular for sweet chilli chicken savoury waffles, ice cream dessert waffles and comforting quick bites.',
    highlights: [
      'Sweet chilli chicken waffle & savoury waffle creations',
      'Ice cream dessert waffles & sweet café treats',
      'Friendly indoor café counter along Mosi-oa-Tunya Road',
    ],
    featuredReview: {
      excerpt: 'Simply the best savoury and sweet waffles in town.',
    },
    secondaryReviewExcerpt: 'Best waffles in Livingstone.',
    images: ['/src/assets/images/restaurants/lusaka/corner_cafe.jpg'],
    photoCaptions: [
      'Sweet chilli chicken waffle, savoury waffles, ice cream waffles & cafe interior',
    ],
    coordinates: { lat: -17.8504, lng: 25.8546 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 08:00–20:30 (Confirm seasonal hours locally)',
      weeklyIntervals: DAILY_INTERVAL(8 * 60, 20 * 60 + 30),
    },
    timeSlots: ['09:00', '12:00', '15:00', '17:30'],
    diningOptions: [
      {
        id: 'sweet-salty-hold',
        name: 'Waffle & Café Order Inquiry',
        description: 'Casual counter service; pay on site',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-hungry-lion-livingstone',
    rank: 28,
    name: 'Hungry Lion Mosi Oa Tunya',
    city: 'Livingstone',
    address: 'Plot 360–365, Mosi-oa-Tunya Rd, Livingstone',
    neighborhood: 'Plot 360–365 · Mosi-oa-Tunya Rd',
    rating: 3.5,
    reviewCount: 15,
    cuisineLabel: 'Fast Food',
    cuisines: ['Fast Food'],
    cuisineOrigins: ['South African'],
    establishmentTypes: ['Quick Bites'],
    mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
    dishes: ['Chicken Dishes', 'Burger', 'Burger and Fries'],
    priceCategory: '$',
    priceTier: 'Cheap Eats',
    dietaryRestrictions: ['Halal'],
    greatFor: ['Families with Children', 'Solo Dining', 'Groups'],
    features: ['Takeout', 'Parking'],
    collectionIds: ['budget-friendly-bites'],
    popularityScore: 74,
    shortDescription:
      'High-street quick-service fried chicken and burger outlet along Mosi-oa-Tunya Road offering value combo meals and fast takeaway counters.',
    highlights: [
      'Crisp fried chicken pieces, value burgers & chips',
      'Central quick-service takeout counter on Mosi-oa-Tunya Rd',
      'Affordable family & individual combo meals',
    ],
    featuredReview: {
      excerpt: 'Good fast food in Livingstone.',
    },
    secondaryReviewExcerpt: 'Note: some traveler reviews mention occasional peak-hour waiting times.',
    menuUrl: 'https://hungrylion.co.zm/',
    images: ['/src/assets/images/restaurants/lusaka/bojangles_1.jpg'],
    photoCaptions: ['Fast-food meals, burgers, chicken & restaurant exterior'],
    coordinates: { lat: -17.8458, lng: 25.8559 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 07:30–23:00',
      weeklyIntervals: DAILY_INTERVAL(7 * 60 + 30, 23 * 60),
    },
    timeSlots: ['10:00', '13:00', '17:30', '20:30'],
    diningOptions: [
      {
        id: 'hungry-lion-counter',
        name: 'Quick-Service Counter Visit',
        description: 'Walk-in counter & takeaway at Plot 360–365 Mosi-oa-Tunya Rd',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-debonairs-livingstone',
    rank: 29,
    name: 'Debonairs Pizza Mosi Oa Tunya Square',
    city: 'Livingstone',
    address: 'Shop 11, Mosi-oa-Tunya Square, Mosi-oa-Tunya Rd, Livingstone',
    neighborhood: 'Mosi-oa-Tunya Square · Shop 11',
    rating: 4.3,
    reviewCount: 4,
    cuisineLabel: 'Pizza, Fast Food',
    cuisines: ['Pizza', 'Fast Food'],
    cuisineOrigins: ['South African'],
    establishmentTypes: ['Quick Bites', 'Restaurants'],
    mealTypes: ['Lunch', 'Dinner'],
    dishes: ['Pizza', 'Chicken Dishes', 'Beef'],
    priceCategory: '$',
    priceTier: 'Cheap Eats',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Families with Children', 'Groups', 'Solo Dining'],
    features: ['Takeout', 'Delivery', 'Parking'],
    collectionIds: ['budget-friendly-bites'],
    popularityScore: 77,
    shortDescription:
      'Quick-service pizzeria inside Mosi-oa-Tunya Square serving hot Triple-Decker pizzas, flatbreads and convenient boxed takeaway or delivery meals.',
    highlights: [
      'Signature hot pizzas & quick takeaway meal deals',
      'Branded dining area inside Mosi-oa-Tunya Square',
      'Convenient takeout & local delivery service',
    ],
    featuredReview: {
      excerpt: 'Great pizzas.',
    },
    secondaryReviewExcerpt: 'Good pizzas.',
    menuUrl: 'https://debonairspizza.africa/',
    images: ['/src/assets/images/restaurants/lusaka/eataly_pizzeria.jpg'],
    photoCaptions: ['Pizzas, takeaway meals, restaurant exterior & branded dining area'],
    coordinates: { lat: -17.8529, lng: 25.8543 },
    schedule: {
      mode: 'clock',
      summary: 'Daily 08:00–22:30',
      weeklyIntervals: DAILY_INTERVAL(8 * 60, 22 * 60 + 30),
    },
    timeSlots: ['12:00', '14:30', '18:30', '20:30'],
    diningOptions: [
      {
        id: 'debonairs-takeout',
        name: 'Pizza Counter & Takeaway Visit',
        description: 'Order fresh pizzas at Shop 11, Mosi-oa-Tunya Square',
        unitPrice: 0,
      },
    ],
  },
  {
    id: 'rest-kubu-cafe-livingstone',
    rank: 30,
    name: 'Kubu Cafe',
    city: 'Livingstone',
    address: 'Kabompo Rd (next to the Fire Station, near Mosi-oa-Tunya Square), Livingstone',
    neighborhood: 'Kabompo Rd · Town Centre',
    rating: 4.3,
    reviewCount: 298,
    cuisineLabel: 'International',
    cuisines: ['International', 'Café', 'Pizza'],
    cuisineOrigins: ['Other International Cuisines'],
    establishmentTypes: ['Restaurants', 'Coffee & Tea', 'Bakeries'],
    mealTypes: ['Breakfast', 'Brunch', 'Lunch', 'Dinner'],
    dishes: ['Burger', 'Pizza', 'Sandwiches', 'Salad', 'Desserts'],
    priceCategory: '$$–$$$',
    priceTier: 'Mid-range',
    dietaryRestrictions: ['Vegetarian Friendly'],
    greatFor: ['Families with Children', 'Groups', 'Couples', 'Solo Dining'],
    features: ['Outdoor Seating', 'Free Wi-Fi', 'Takeout', 'Parking'],
    collectionIds: ['local-eats'],
    popularityScore: 88,
    shortDescription:
      'Long-established Livingstone café and all-day kitchen near Kabompo Road known for roasted coffee, hearty brunches, salads, burgers, pizzas and homemade cakes.',
    highlights: [
      'Freshly brewed coffee, breakfasts, salads, burgers & pizzas',
      'Shaded café dining terrace & welcoming town-centre hub',
      'Consistent 4.3/5 rating across nearly 300 traveler reviews',
    ],
    menuUrl: 'https://kubucafe.com/',
    images: ['/src/assets/images/restaurants/cafe_zambezi_food.jpg'],
    photoCaptions: ['Kubu Cafe dining, fresh food, espresso drinks & café setting'],
    coordinates: { lat: -17.8482, lng: 25.8532 },
    schedule: {
      mode: 'clock',
      summary: 'Mon–Sat 08:30–22:00 · Sun 08:30–17:00',
      weeklyIntervals: {
        0: [{ openMinutes: 8 * 60 + 30, closeMinutes: 17 * 60 }],
        1: [{ openMinutes: 8 * 60 + 30, closeMinutes: 22 * 60 }],
        2: [{ openMinutes: 8 * 60 + 30, closeMinutes: 22 * 60 }],
        3: [{ openMinutes: 8 * 60 + 30, closeMinutes: 22 * 60 }],
        4: [{ openMinutes: 8 * 60 + 30, closeMinutes: 22 * 60 }],
        5: [{ openMinutes: 8 * 60 + 30, closeMinutes: 22 * 60 }],
        6: [{ openMinutes: 8 * 60 + 30, closeMinutes: 22 * 60 }],
      },
    },
    timeSlots: ['09:00', '12:30', '16:00', '19:30'],
    diningOptions: [
      {
        id: 'kubu-cafe-hold',
        name: 'Café Table Request',
        description: 'Reserve breakfast, lunch or evening table at Kubu Cafe',
        unitPrice: 0,
      },
    ],
  },
];

/**
 * Sponsored Livingstone listing displayed separately in a Sponsored section
 * and excluded from organic 1–30 rankings and totals.
 */
export const LIVINGSTONE_SPONSORED_RESTAURANT: RestaurantEntry = {
  id: 'rest-kwazambezi-livingstone-sponsored',
  rank: 0,
  name: 'kwaZambezi',
  city: 'Livingstone',
  address: 'Livingstone, Zambia',
  neighborhood: 'Livingstone',
  rating: null,
  reviewCount: null,
  cuisineLabel: 'Casual Dining, Zambian',
  cuisines: ['African', 'Café'],
  cuisineOrigins: ['Zambian'],
  establishmentTypes: ['Restaurants', 'Quick Bites'],
  mealTypes: ['Breakfast', 'Lunch', 'Dinner'],
  dishes: ['Chicken Dishes', 'Beef', 'Local Zambian Dishes'],
  priceCategory: '$',
  priceTier: 'Cheap Eats',
  dietaryRestrictions: [],
  greatFor: ['Groups', 'Families with Children', 'Solo Dining'],
  features: ['Outdoor Seating', 'Takeout'],
  collectionIds: [],
  popularityScore: 0,
  isSponsored: true,
  shortDescription:
    'Featured Livingstone dining partner offering affordable casual meals, grilled skewers and refreshing daytime drinks in an open-air setting.',
  highlights: [
    'Budget-friendly ($) casual dining in Livingstone',
    'Open now for daytime and evening guests',
    'Shaded open-air table service',
  ],
  images: ['/src/assets/images/kwazambezi_sponsored_eats_1796498994308.jpg'],
  photoCaptions: [
    'Illustrative dish visual: Open-air grilled skewers, spiced chips & iced tea at kwaZambezi',
  ],
  isIllustrativeVisual: true,
  coordinates: { lat: -17.8535, lng: 25.8515 },
  schedule: {
    mode: 'clock',
    summary: 'Daily 08:00–22:00',
    weeklyIntervals: DAILY_INTERVAL(8 * 60, 22 * 60),
  },
  timeSlots: ['10:00', '12:30', '16:00', '19:00'],
  diningOptions: [
    {
      id: 'kwazambezi-visit',
      name: 'Casual Dining Table Hold',
      description: 'Request daytime or evening seating at kwaZambezi ($)',
      unitPrice: 0,
    },
  ],
};

const byId = new Map<string, RestaurantEntry>(
  [...LUSAKA_RESTAURANTS, ...LIVINGSTONE_RESTAURANTS].map((r) => [r.id, r])
);

/**
 * Homepage 10-card Featured Restaurants carousel preserving the original 10 showcase picks.
 */
export const FEATURED_RESTAURANTS: RestaurantEntry[] = [
  byId.get('rest-botanica-lusaka')!,
  byId.get('rest-chuma-grill-lusaka')!,
  byId.get('rest-marlin-lusaka')!,
  byId.get('rest-cubana-arcades-lusaka')!,
  byId.get('rest-elephant-cafe-livingstone')!,
  byId.get('rest-cafe-zambezi-livingstone')!,
  byId.get('rest-moonbow-livingstone')!,
  byId.get('rest-olgas-livingstone')!,
  byId.get('rest-aurum-livingstone')!,
  byId.get('rest-latitude15-lusaka')!,
];

/**
 * Full deduplicated Zambia organic restaurants dataset (40 Lusaka + 30 Livingstone = 70 listings).
 */
export const RESTAURANTS_DATABASE: RestaurantEntry[] = [
  ...LUSAKA_RESTAURANTS,
  ...LIVINGSTONE_RESTAURANTS,
];

export interface LusakaCollectionMeta {
  id: RestaurantCollectionId;
  title: string;
  subtitle: string;
  restaurantIds: string[];
}

export const LUSAKA_FEATURED_COLLECTIONS: readonly LusakaCollectionMeta[] = [
  {
    id: 'top-restaurants',
    title: 'Top Restaurants',
    subtitle:
      'Highest-rated and most recognized Lusaka dining rooms, grills and culinary destinations.',
    restaurantIds: [
      'rest-botanica-lusaka',
      'rest-chuma-grill-lusaka',
      'rest-marlin-lusaka',
      'rest-cubana-arcades-lusaka',
      'rest-latitude15-lusaka',
      'rest-mpoto-yathu-lusaka',
      'rest-royal-dil-lusaka',
      'rest-cantina-lusaka',
      'rest-copper-pot-lusaka',
      'rest-mozambik-lusaka',
    ],
  },
  {
    id: 'fine-dining',
    title: 'Fine Dining',
    subtitle:
      'Upscale tasting menus, romantic dining rooms, cellar pairings and special-occasion patisserie.',
    restaurantIds: [
      'rest-botanica-lusaka',
      'rest-latitude15-lusaka',
      'rest-dar-lalla-lusaka',
      'rest-harrys-grill-lusaka',
      'rest-copper-pot-lusaka',
      'rest-busisiwe-bakery-lusaka',
      'rest-lilayi-lodge-lusaka',
    ],
  },
  {
    id: 'local-eats',
    title: 'Local Eats',
    subtitle:
      'Beloved Lusaka neighborhood spots, garden cafés, shoka nyama grills and casual family favourites.',
    restaurantIds: [
      'rest-bees-knees-lusaka',
      'rest-lilayi-lodge-lusaka',
      'rest-bonanza-golf-lusaka',
      'rest-eataly-pizzeria-lusaka',
      'rest-dewberry-cottage-lusaka',
      'rest-scallywags-lusaka',
      'rest-gourmet-restaurant-lusaka',
      'rest-la-bottega-lusaka',
      'rest-corner-cafe-lusaka',
      'rest-grandaddys-shoka-nyama-lusaka',
    ],
  },
  {
    id: 'budget-friendly-bites',
    title: 'Budget-Friendly Bites',
    subtitle:
      'Approachable Lusaka coffee shops, healthy bowls, grilled eats and lively neighborhood hangouts.',
    restaurantIds: [
      'rest-chuma-grill-lusaka',
      'rest-marlin-lusaka',
      'rest-bees-knees-lusaka',
      'rest-cubana-arcades-lusaka',
      'rest-mint-lounge-lusaka',
      'rest-three-trees-lusaka',
      'rest-zambean-coffee-lusaka',
      'rest-royal-dil-lusaka',
      'rest-bojangles-lusaka',
    ],
  },
];

export interface LusakaFaqItem {
  id: string;
  question: string;
  answer: string;
  recommendedIds: string[];
}

export const LUSAKA_RESTAURANT_FAQS: readonly LusakaFaqItem[] = [
  {
    id: 'faq-delivery',
    question: 'What are the best restaurants in Lusaka that deliver?',
    answer:
      'Popular Lusaka kitchens offering delivery include North Indian favourites The Royal Dil (Lake Rd) and Dil Restaurant (Acacia Park), Lebanese-Indian café Cremosa (Olympia Park), Chinese-Indian staple Hot Wok (Rhodes Park), Busisiwe Cake & Bakeshop for pre-ordered pastries, and Eataly Pizzeria for wood-fired pizza.',
    recommendedIds: [
      'rest-royal-dil-lusaka',
      'rest-dil-lusaka',
      'rest-cremosa-lusaka',
      'rest-hot-wok-lusaka',
      'rest-eataly-pizzeria-lusaka',
    ],
  },
  {
    id: 'faq-takeout',
    question: 'What are the best restaurants in Lusaka that provide takeout?',
    answer:
      'Travelers looking for convenient pickup or takeout across Lusaka frequently choose Mozambik Lusaka at Pinnacle Mall, Gourmet Restaurant and Prime Joint at EastPark Mall, Cantina in Kabulonga, Eataly Pizzeria, Mint Lounge, La Bottega, Scallywags Café, The Zambean Coffee Co., and Hot Wok.',
    recommendedIds: [
      'rest-mozambik-lusaka',
      'rest-gourmet-restaurant-lusaka',
      'rest-cantina-lusaka',
      'rest-eataly-pizzeria-lusaka',
      'rest-mint-lounge-lusaka',
    ],
  },
  {
    id: 'faq-popular',
    question: 'What are the most popular restaurants in Lusaka?',
    answer:
      'Top-ranked and widely visited dining destinations in Lusaka include Botanica at Ciêla Resort, Chuma Grill & Bar at Radisson Blu, heritage steakhouse Marlin Restaurant at The Lusaka Club, Cubaña Arcades Mall, Latitude 15 Degrees Restaurant in Kabulonga, Mpoto Yathu, and The Royal Dil.',
    recommendedIds: [
      'rest-botanica-lusaka',
      'rest-chuma-grill-lusaka',
      'rest-marlin-lusaka',
      'rest-cubana-arcades-lusaka',
      'rest-latitude15-lusaka',
    ],
  },
  {
    id: 'faq-families',
    question: 'What are the best restaurants in Lusaka for families with children?',
    answer:
      'Eataly Pizzeria in Rhodes Park offers dedicated outdoor play space alongside pizza and sushi, while Mint Lounge, 3 Trees, Bonanza Golf Course Restaurant, Lilayi Lodge, Chuma Grill & Bar, Mozambik Lusaka, and The Royal Dil provide welcoming, family-friendly seating.',
    recommendedIds: [
      'rest-eataly-pizzeria-lusaka',
      'rest-bonanza-golf-lusaka',
      'rest-lilayi-lodge-lusaka',
      'rest-mozambik-lusaka',
      'rest-chuma-grill-lusaka',
    ],
  },
  {
    id: 'faq-cheap-eats',
    question: 'What are the best restaurants in Lusaka for cheap eats?',
    answer:
      'For approachable, budget-friendly meals and daytime coffee stops, visit Mint Lounge, The Zambean Coffee Co., The Corner Café, Scallywags Café and Restaurant, The Bee’s Knees Bar & Grill in Woodlands, and traditional open-air shoka nyama grill Grandaddy’s Shoka Nyama.',
    recommendedIds: [
      'rest-mint-lounge-lusaka',
      'rest-zambean-coffee-lusaka',
      'rest-corner-cafe-lusaka',
      'rest-scallywags-lusaka',
      'rest-bees-knees-lusaka',
      'rest-grandaddys-shoka-nyama-lusaka',
    ],
  },
  {
    id: 'faq-zambian',
    question: 'Where can visitors find authentic Zambian food in Lusaka?',
    answer:
      'Mpoto Yathu on Omelo Mumba Rd specialises in traditional Zambian dishes including nshima, Kariba bream, village chicken and shoka steak, while Grandaddy’s Shoka Nyama offers authentic open-air Zambian charcoal grills. For contemporary fine-dining interpretations using impwa and kandolo, book Botanica at Ciêla Resort.',
    recommendedIds: [
      'rest-mpoto-yathu-lusaka',
      'rest-grandaddys-shoka-nyama-lusaka',
      'rest-botanica-lusaka',
      'rest-chuma-grill-lusaka',
    ],
  },
  {
    id: 'faq-chinese',
    question: 'What are the best Chinese restaurants in Lusaka?',
    answer:
      'Hot Wok on Joseph Mwilwa Rd in Rhodes Park is a long-running local favourite for Chinese stir-fries, dim sum and Hakka noodles, while Copper Pot Restaurant at Neelkanth Sarovar Premiere features Pan-Asian and Chinese dishes alongside Indian and Zambian fare.',
    recommendedIds: ['rest-hot-wok-lusaka', 'rest-copper-pot-lusaka'],
  },
  {
    id: 'faq-italian',
    question: 'What are the best Italian restaurants in Lusaka?',
    answer:
      'La Bottega on Chindo Rd specialises in handmade pasta, paninis, espresso and tiramisu; Eataly Pizzeria in Rhodes Park bakes crisp wood-fired pizzas; Piatto Restaurant at Embassy Mall pairs Mediterranean-Italian dishes with sushi; and Dacapo Coffee and Lounge Bar serves Italian café fare and pizzas.',
    recommendedIds: [
      'rest-la-bottega-lusaka',
      'rest-eataly-pizzeria-lusaka',
      'rest-piatto-lusaka',
      'rest-dacapo-lusaka',
    ],
  },
  {
    id: 'faq-fine-dining',
    question: 'What are the best fine dining restaurants in Lusaka?',
    answer:
      'Botanica at Ciêla Resort & Spa leads Lusaka’s contemporary tasting-menu scene, alongside Lilayi Lodge inside Lilayi Game Reserve, Moroccan dining room Dar Lalla, Harry’s Grill at Sandy’s Creations, Copper Pot Restaurant at Neelkanth Sarovar Premiere, Curate Restaurant at InterContinental, and Latitude 15 Degrees Restaurant.',
    recommendedIds: [
      'rest-botanica-lusaka',
      'rest-lilayi-lodge-lusaka',
      'rest-dar-lalla-lusaka',
      'rest-harrys-grill-lusaka',
      'rest-copper-pot-lusaka',
      'rest-latitude15-lusaka',
    ],
  },
];

export function restaurantToListing(restaurant: RestaurantEntry): Listing {
  const leadOption = restaurant.diningOptions[0];
  return {
    id: restaurant.id,
    category: 'restaurants',
    subcategory: restaurant.cuisineLabel,
    city: restaurant.city as ListingCity,
    neighborhood: restaurant.neighborhood,
    title: restaurant.name,
    subtitle: `${restaurant.cuisineLabel} · ${restaurant.address}`,
    description: restaurant.shortDescription,
    rating: restaurant.rating ?? 0,
    reviewCount: restaurant.reviewCount ?? 0,
    basePrice: leadOption ? leadOption.unitPrice : 0,
    priceUnitLabel: 'guest',
    imageUrl: restaurant.images[0],
    cuisine: restaurant.cuisineLabel,
    timeSlots: restaurant.timeSlots,
    tags:
      restaurant.priceCategory === '$$$$'
        ? ['luxury', 'top-rated']
        : ['top-rated'],
    freeCancellation: true,
    highlights: restaurant.highlights,
    inclusions: [
      `Location: ${restaurant.address}`,
      `Hours: ${restaurant.schedule.summary}`,
    ],
    reviews: [],
    packageOptions: restaurant.diningOptions,
  };
}
