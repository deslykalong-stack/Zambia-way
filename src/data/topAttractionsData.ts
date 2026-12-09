import { BookingCategory } from '../types/booking';

export const TOTAL_ATTRACTIONS_DIRECTORY_COUNT = 461;
export const ATTRACTIONS_PAGE_SIZE = 30;
export const ATTRACTIONS_TOTAL_PAGES = Math.ceil(
  TOTAL_ATTRACTIONS_DIRECTORY_COUNT / ATTRACTIONS_PAGE_SIZE
);

export type AttractionTypeOption =
  | 'Boat Tours & Water Sports'
  | 'Nature & Parks'
  | 'Sights & Landmarks'
  | 'Nightlife'
  | 'Museums'
  | 'Shopping'
  | 'Art Galleries'
  | 'Waterfalls'
  | 'Historical Sites'
  | 'Religious Sites'
  | 'Outdoor Activities'
  | 'Spas & Wellness'
  | 'Tours & Transport'
  | 'Farms & Gardens';

export type GoodForOption =
  | 'Couples'
  | 'Families with children'
  | 'Large groups'
  | 'Solo travellers'
  | 'Budget-friendly';

export type HeaderCategoryPreset =
  | 'Attractions'
  | 'Nature & Parks'
  | 'Waterfalls & Geologic'
  | 'Museums & Heritage'
  | 'Art Galleries & Culture'
  | 'Shopping & Markets'
  | 'Tours & Adventure';

export interface ExperienceOption {
  id: string;
  title: string;
  duration: string;
  price: number;
  unitLabel: string;
  bookingCategory: BookingCategory;
}

export interface FeaturedAttractionReview {
  author: string;
  excerpt: string;
}

export interface TopAttractionEntry {
  rank: number;
  id: string;
  name: string;
  rating?: number;
  reviewCount?: number;
  categoryLabel: string;
  headerCategories: HeaderCategoryPreset[];
  attractionTypes: AttractionTypeOption[];
  isTravellersChoice: boolean;
  goodFor: GoodForOption[];
  location?: string;
  verificationNote?: string;
  shortDescription?: string;
  featuredReview?: FeaturedAttractionReview;
  experienceCount?: number;
  imageUrl: string;
  galleryImages: string[];
  waysToExperience?: ExperienceOption[];
}

export interface TravellerReviewRecord {
  id: string;
  reviewerName: string;
  location?: string;
  contributionsCount?: number;
  rating?: number;
  title?: string;
  text?: string;
  extendedText?: string;
  attractionName: string;
  dateWritten?: string;
}

export const ATTRACTION_TYPE_FILTERS: AttractionTypeOption[] = [
  'Boat Tours & Water Sports',
  'Nature & Parks',
  'Sights & Landmarks',
  'Nightlife',
  'Museums',
  'Shopping',
  'Art Galleries',
  'Waterfalls',
  'Historical Sites',
  'Religious Sites',
  'Outdoor Activities',
  'Spas & Wellness',
  'Tours & Transport',
  'Farms & Gardens',
];

export const GOOD_FOR_FILTERS: GoodForOption[] = [
  'Couples',
  'Families with children',
  'Large groups',
  'Solo travellers',
  'Budget-friendly',
];

export type AttractionLocationFilterOption =
  | 'Livingstone'
  | 'Lusaka'
  | 'Luapula & Northern'
  | 'Central & Copperbelt'
  | 'North-Western'
  | 'Southern & Western'
  | 'Eastern Province';

export const ATTRACTION_LOCATION_FILTERS: AttractionLocationFilterOption[] = [
  'Livingstone',
  'Lusaka',
  'Luapula & Northern',
  'Central & Copperbelt',
  'North-Western',
  'Southern & Western',
  'Eastern Province',
];

export const matchesAttractionLocationFilter = (
  item: TopAttractionEntry,
  filter: AttractionLocationFilterOption
): boolean => {
  const haystack = `${item.name} ${item.location ?? ''} ${item.shortDescription ?? ''}`.toLowerCase();
  switch (filter) {
    case 'Livingstone':
      return (
        haystack.includes('livingstone') ||
        haystack.includes('victoria falls') ||
        haystack.includes("devil's pool") ||
        haystack.includes('batoka') ||
        haystack.includes('mosi-oa-tunya') ||
        haystack.includes('mukuni') ||
        haystack.includes('kazungula')
      );
    case 'Lusaka':
      return (
        haystack.includes('lusaka') ||
        haystack.includes('nkwashi') ||
        haystack.includes('chilanga') ||
        haystack.includes('chilenje') ||
        haystack.includes('kabwata') ||
        haystack.includes('manda hill') ||
        haystack.includes('great escape') ||
        haystack.includes('eastpark') ||
        haystack.includes('arcades') ||
        haystack.includes('pakati') ||
        haystack.includes('levy') ||
        haystack.includes('mulungushi international') ||
        haystack.includes('freedom statue') ||
        haystack.includes('st. ignatius') ||
        haystack.includes('jame mosque') ||
        haystack.includes('henry tayali') ||
        haystack.includes('37d gallery') ||
        haystack.includes('lower zambezi') ||
        haystack.includes('rufunsa')
      );
    case 'Luapula & Northern':
      return (
        haystack.includes('luapula') ||
        haystack.includes('northern') ||
        haystack.includes('kasama') ||
        haystack.includes('mbala') ||
        haystack.includes('mansa') ||
        haystack.includes('bangweulu') ||
        haystack.includes('lumangwe') ||
        haystack.includes('ntumbachushi') ||
        haystack.includes('chishimba') ||
        haystack.includes('kalambo') ||
        haystack.includes('mumbuluma') ||
        haystack.includes('tanganyika') ||
        haystack.includes('moto moto') ||
        haystack.includes('mwela') ||
        haystack.includes('shiwa') ||
        haystack.includes('kapishya') ||
        haystack.includes('muchinga')
      );
    case 'Central & Copperbelt':
      return (
        haystack.includes('central') ||
        haystack.includes('copperbelt') ||
        haystack.includes('kabwe') ||
        haystack.includes('ndola') ||
        haystack.includes('chingola') ||
        haystack.includes('chisamba') ||
        haystack.includes('serenje') ||
        haystack.includes('kundalila') ||
        haystack.includes('kashiba') ||
        haystack.includes('mukuyu') ||
        haystack.includes('mulungushi dam') ||
        haystack.includes('chimfunshi') ||
        haystack.includes('parays') ||
        haystack.includes('kitwe') ||
        haystack.includes('kasanka')
      );
    case 'North-Western':
      return (
        haystack.includes('solwezi') ||
        haystack.includes('north-western') ||
        haystack.includes('mutanda') ||
        haystack.includes('nyambwezu') ||
        haystack.includes('likumbi') ||
        haystack.includes('luvale')
      );
    case 'Southern & Western':
      return (
        haystack.includes('siavonga') ||
        haystack.includes('kariba') ||
        haystack.includes('choma') ||
        haystack.includes('sioma') ||
        haystack.includes('ngonye') ||
        haystack.includes('liuwa') ||
        haystack.includes('kafue') ||
        haystack.includes('mutanda') ||
        haystack.includes('nyambwezu') ||
        haystack.includes('western zambia') ||
        haystack.includes('simalaha') ||
        haystack.includes('mazabuka')
      );
    case 'Eastern Province':
      return (
        haystack.includes('luangwa') ||
        haystack.includes('mfuwe') ||
        haystack.includes('eastern')
      );
    default:
      return true;
  }
};

// Consolidated, deduplicated & audited Zambian Attractions directory (461 unique listings; Pages 1–16)
export const LOADED_ATTRACTIONS: TopAttractionEntry[] = [
  {
    "rank": 1,
    "id": "top-1-devils-pool",
    "name": "Devil's Pool",
    "rating": 4.8,
    "reviewCount": 1709,
    "categoryLabel": "Geologic Formations",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Sights & Landmarks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "location": "Livingstone, Southern Province",
    "shortDescription": "A natural basalt rock infinity pool on Livingstone Island at the edge of Victoria Falls, reached by boat during the low-water Zambezi season with river guides.",
    "imageUrl": "/src/assets/images/attraction_devils_pool_1796082565000.jpg",
    "galleryImages": [
      "/src/assets/images/attraction_devils_pool_1796082565000.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg"
    ],
    "waysToExperience": [
      {
        "id": "exp-devils-pool-morning",
        "title": "Livingstone Island Boat Crossing & Devil's Pool",
        "duration": "2.5 Hours · Guided River Slot",
        "price": 135,
        "unitLabel": "traveler",
        "bookingCategory": "attractions"
      }
    ]
  },
  {
    "rank": 2,
    "id": "top-2-victoria-falls",
    "name": "Victoria Falls",
    "rating": 4.8,
    "reviewCount": 1599,
    "categoryLabel": "Waterfalls",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Waterfalls",
      "Nature & Parks",
      "Sights & Landmarks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Livingstone, Southern Province",
    "shortDescription": "Known locally as Mosi-oa-Tunya (\"The Smoke That Thunders\"), this 1.7-kilometre-wide curtain of cascading Zambezi water plunges over 100 metres into Batoka Gorge.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/attraction_devils_pool_1796082565000.jpg",
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg"
    ],
    "waysToExperience": [
      {
        "id": "exp-victoria-falls-walk",
        "title": "Victoria Falls Guided Rainforest Walk",
        "duration": "3.5 Hours · All 16 Zambian Viewpoints",
        "price": 75,
        "unitLabel": "traveler",
        "bookingCategory": "attractions"
      },
      {
        "id": "exp-victoria-falls-heli",
        "title": "Livingstone Grand Falls & Gorge Overview Tour",
        "duration": "6 Hours · Full-Day Guided",
        "price": 185,
        "unitLabel": "traveler",
        "bookingCategory": "tours-safaris"
      }
    ]
  },
  {
    "rank": 3,
    "id": "top-3-chaminuka-nature-reserve",
    "name": "Chaminuka Nature Reserve",
    "rating": 4.1,
    "reviewCount": 372,
    "categoryLabel": "Nature & Wildlife Areas",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Couples",
      "Large groups"
    ],
    "location": "Chisamba / Lusaka Province",
    "shortDescription": "Private 10,000-acre wildlife reserve and cultural estate northeast of Lusaka featuring game drives, lakeside boat excursions, and Zambian art collections.",
    "imageUrl": "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ],
    "waysToExperience": [
      {
        "id": "exp-chaminuka-day",
        "title": "Chaminuka Nature Reserve Day Safari & Lake Cruise",
        "duration": "Half-Day · From Lusaka",
        "price": 65,
        "unitLabel": "traveler",
        "bookingCategory": "wildlife"
      }
    ]
  },
  {
    "rank": 4,
    "id": "top-4-mosi-oa-tunya-np",
    "name": "Mosi-oa-Tunya National Park",
    "rating": 4.7,
    "reviewCount": 365,
    "categoryLabel": "National Parks",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Waterfalls",
      "Outdoor Activities"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Families with children",
      "Couples",
      "Solo travellers"
    ],
    "location": "Livingstone, Southern Province",
    "shortDescription": "UNESCO-listed riverine park combining the Zambian Victoria Falls rainforest viewpoints with an upstream sanctuary sheltering elephants, giraffes, and white rhinos.",
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ],
    "waysToExperience": [
      {
        "id": "exp-mosi-park-drive",
        "title": "Mosi-oa-Tunya Game Drive & Rhino Walk",
        "duration": "4 Hours · Morning or Afternoon",
        "price": 75,
        "unitLabel": "traveler",
        "bookingCategory": "wildlife"
      }
    ]
  },
  {
    "rank": 5,
    "id": "top-5-sunday-crafts-market",
    "name": "Sunday Crafts Market",
    "rating": 4.2,
    "reviewCount": 76,
    "categoryLabel": "Flea & Street Markets",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Shopping",
      "Art Galleries"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Budget-friendly",
      "Solo travellers",
      "Couples"
    ],
    "location": "Lusaka, Lusaka Province",
    "shortDescription": "Open-air weekend artisan market in Lusaka featuring hand-carved wooden sculptures, malachite jewellery, chitenge textiles, woven baskets, and local paintings.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
      "/src/assets/images/zambian_art_gallery_1796089528050.jpg",
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 6,
    "id": "top-6-lower-zambezi-np",
    "name": "Lower Zambezi National Park",
    "rating": 4.6,
    "reviewCount": 137,
    "categoryLabel": "National Parks",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Boat Tours & Water Sports",
      "Outdoor Activities"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Lower Zambezi, Lusaka Province",
    "shortDescription": "Escarpment-framed wilderness along the lower Zambezi River renowned for channel canoeing past elephants, river cruises, tiger fishing, and open 4x4 safaris.",
    "imageUrl": "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
    "galleryImages": [
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ],
    "waysToExperience": [
      {
        "id": "exp-lower-zambezi-canoe",
        "title": "Lower Zambezi Canoe & River Wildlife Excursion",
        "duration": "Full-Day · Guided Channel Safari",
        "price": 185,
        "unitLabel": "traveler",
        "bookingCategory": "wildlife"
      }
    ]
  },
  {
    "rank": 7,
    "id": "top-7-livingstone-museum",
    "name": "Livingstone Museum",
    "rating": 3.9,
    "reviewCount": 605,
    "categoryLabel": "History Museums",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Museums",
      "Historical Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Budget-friendly",
      "Solo travellers"
    ],
    "location": "Livingstone, Southern Province",
    "shortDescription": "Zambia’s oldest national museum (founded 1934), showcasing archaeological artifacts, ethnography galleries, natural history displays, and independence archives.",
    "imageUrl": "/src/assets/images/livingstone_museum_exhibits_1796089528350.jpg",
    "galleryImages": [
      "/src/assets/images/livingstone_museum_exhibits_1796089528350.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ],
    "waysToExperience": [
      {
        "id": "exp-livingstone-museum-walk",
        "title": "Livingstone Museum & Railway Heritage Guided Tour",
        "duration": "2.5 Hours · Historian Guide",
        "price": 35,
        "unitLabel": "traveler",
        "bookingCategory": "culture"
      }
    ]
  },
  {
    "rank": 8,
    "id": "top-8-37d-gallery",
    "name": "37D Gallery",
    "rating": 4.8,
    "reviewCount": 46,
    "categoryLabel": "Art Galleries",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Art Galleries",
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Budget-friendly"
    ],
    "location": "Kabulonga, Lusaka",
    "shortDescription": "Contemporary fine art gallery in Lusaka showcasing emerging and established Zambian painters, sculptors, and mixed-media exhibitions.",
    "imageUrl": "/src/assets/images/zambian_art_gallery_1796089528050.jpg",
    "galleryImages": [
      "/src/assets/images/zambian_art_gallery_1796089528050.jpg",
      "/src/assets/images/dining_lusaka_terrace_1795960069457.jpg",
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 9,
    "id": "top-9-royal-livingstone-express",
    "name": "The Royal Livingstone Express",
    "rating": 4.3,
    "reviewCount": 250,
    "categoryLabel": "Scenic Railroads",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Sights & Landmarks",
      "Historical Sites",
      "Nightlife"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Large groups"
    ],
    "location": "Livingstone, Southern Province",
    "shortDescription": "Restored vintage steam locomotive and heritage dining carriages operating twilight journeys across Mosi-oa-Tunya National Park onto Victoria Falls Bridge.",
    "imageUrl": "/src/assets/images/royal_livingstone_express_1796089527659.jpg",
    "galleryImages": [
      "/src/assets/images/royal_livingstone_express_1796089527659.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg"
    ],
    "waysToExperience": [
      {
        "id": "exp-steam-train-dinner",
        "title": "Royal Livingstone Express Sunset Steam & Dinner",
        "duration": "4 Hours · Multi-Course Dining",
        "price": 210,
        "unitLabel": "traveler",
        "bookingCategory": "tours-safaris"
      }
    ]
  },
  {
    "rank": 10,
    "id": "top-10-south-luangwa-np",
    "name": "South Luangwa National Park",
    "rating": 4.9,
    "reviewCount": 93,
    "categoryLabel": "Parks",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Mfuwe, Eastern Province",
    "shortDescription": "Celebrated as the birthplace of the African walking safari, sheltering dense leopard populations, Thornicroft’s giraffes, wild dogs, and oxbow lagoons.",
    "imageUrl": "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ],
    "waysToExperience": [
      {
        "id": "exp-luangwa-leopard-drive",
        "title": "South Luangwa Dawn & Dusk Leopard Game Drive",
        "duration": "4.5 Hours · Open 4x4 Safari",
        "price": 145,
        "unitLabel": "traveler",
        "bookingCategory": "wildlife"
      }
    ]
  },
  {
    "rank": 11,
    "id": "top-11-livingstone-crocodile-park",
    "name": "Livingstone Crocodile Park",
    "rating": 4.1,
    "reviewCount": 128,
    "categoryLabel": "Nature & Wildlife Areas",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Budget-friendly"
    ],
    "location": "Livingstone, Southern Province",
    "shortDescription": "Reptile and wildlife sanctuary along Mosi-oa-Tunya Road featuring Nile crocodiles, tortoises, snakes, and guided educational reptile tours.",
    "imageUrl": "/src/assets/images/nile_crocodile_park_1796089528554.jpg",
    "galleryImages": [
      "/src/assets/images/nile_crocodile_park_1796089528554.jpg",
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ]
  },
  {
    "rank": 12,
    "id": "top-12-lusaka-national-park",
    "name": "Lusaka National Park",
    "rating": 3.4,
    "reviewCount": 59,
    "categoryLabel": "Nature & Wildlife Areas",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Budget-friendly",
      "Solo travellers"
    ],
    "location": "Lusaka South, Lusaka Province",
    "shortDescription": "Zambia’s newest national park located 30 minutes southeast of central Lusaka, home to protected white rhinos, eland, sable antelope, and picnic viewpoints.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ],
    "waysToExperience": [
      {
        "id": "exp-lusaka-np-halfday",
        "title": "Lusaka National Park & Rhino Sanctuary Excursion",
        "duration": "3.5 Hours · Half-Day Tour",
        "price": 52,
        "unitLabel": "traveler",
        "bookingCategory": "attractions"
      }
    ]
  },
  {
    "rank": 13,
    "id": "top-13-zambia-national-museum",
    "name": "Zambia National Museum",
    "rating": 3.4,
    "reviewCount": 120,
    "categoryLabel": "Specialty Museums",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Museums",
      "Historical Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Budget-friendly",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Independence Avenue, Lusaka",
    "shortDescription": "Flagship capital museum in Lusaka displaying Zambian archaeological collections, cultural heritage artifacts, contemporary sculpture, and historical archives.",
    "imageUrl": "/src/assets/images/zambian_art_gallery_1796089528050.jpg",
    "galleryImages": [
      "/src/assets/images/zambian_art_gallery_1796089528050.jpg",
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 14,
    "id": "top-14-mukuni-village",
    "name": "Mukuni Village",
    "rating": 4.5,
    "reviewCount": 70,
    "categoryLabel": "Points of Interest & Landmarks",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Sights & Landmarks",
      "Historical Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Couples",
      "Large groups",
      "Budget-friendly"
    ],
    "location": "Chief Mukuni Chiefdom, Livingstone",
    "shortDescription": "Historic 700-year-old Leya royal village near Victoria Falls offering resident-guided tours of traditional homesteads, crafts, and community heritage.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ],
    "waysToExperience": [
      {
        "id": "exp-mukuni-village-tour",
        "title": "Mukuni Royal Village & Craft Courtyard Tour",
        "duration": "2.5 Hours · Community Guide",
        "price": 42,
        "unitLabel": "traveler",
        "bookingCategory": "culture"
      }
    ]
  },
  {
    "rank": 15,
    "id": "top-15-kalimba-reptile-park",
    "name": "Kalimba Reptile Park",
    "rating": 3.7,
    "reviewCount": 79,
    "categoryLabel": "Nature & Wildlife Areas",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Budget-friendly"
    ],
    "location": "Chisamba Road, Lusaka",
    "shortDescription": "Family-friendly reptile sanctuary outside Lusaka featuring Nile crocodiles, tortoises, and indigenous snakes alongside shaded picnic grounds.",
    "imageUrl": "/src/assets/images/nile_crocodile_park_1796089528554.jpg",
    "galleryImages": [
      "/src/assets/images/nile_crocodile_park_1796089528554.jpg",
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 16,
    "id": "top-16-gorge-swing",
    "name": "Gorge Swing",
    "rating": 4.9,
    "reviewCount": 28,
    "categoryLabel": "Points of Interest & Landmarks",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Outdoor Activities",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "location": "Batoka Gorge, Livingstone",
    "shortDescription": "High-adrenaline 70-metre freefall and giant pendulum swing suspended 120 metres above the Zambezi River rapids in Batoka Gorge.",
    "imageUrl": "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ],
    "waysToExperience": [
      {
        "id": "exp-gorge-swing-jump",
        "title": "Batoka Gorge Swing (Solo or Tandem)",
        "duration": "1.5 Hours · Certified Rigging Crew",
        "price": 110,
        "unitLabel": "traveler",
        "bookingCategory": "adventure"
      }
    ]
  },
  {
    "rank": 17,
    "id": "top-17-eastpark-mall",
    "name": "Eastpark Mall",
    "rating": 4.2,
    "reviewCount": 60,
    "categoryLabel": "Shopping Malls",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Shopping",
      "Nightlife"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Large groups",
      "Budget-friendly"
    ],
    "location": "Great East Road, Lusaka",
    "shortDescription": "Modern open-air and indoor lifestyle mall in Lusaka combining retail boutiques, supermarkets, dining terraces, cafés, and evening entertainment.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
      "/src/assets/images/dining_lusaka_terrace_1795960069457.jpg"
    ]
  },
  {
    "rank": 18,
    "id": "top-18-arcades-shopping-mall",
    "name": "Arcades Shopping Mall",
    "rating": 3.7,
    "reviewCount": 80,
    "categoryLabel": "Shopping Malls",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Shopping",
      "Nightlife"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Large groups",
      "Budget-friendly"
    ],
    "location": "Great East Road, Lusaka",
    "shortDescription": "Established Lusaka shopping and dining hub adjacent to the Sunday Crafts Market, offering restaurants, coffee spots, boutiques, and convenience services.",
    "imageUrl": "/src/assets/images/dining_lusaka_terrace_1795960069457.jpg",
    "galleryImages": [
      "/src/assets/images/dining_lusaka_terrace_1795960069457.jpg",
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 19,
    "id": "top-19-pakati-sunday-market",
    "name": "Pakati Sunday Market",
    "rating": 4.4,
    "reviewCount": 19,
    "categoryLabel": "Flea & Street Markets",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Shopping",
      "Art Galleries"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Budget-friendly",
      "Solo travellers",
      "Couples"
    ],
    "location": "Lusaka, Lusaka Province",
    "shortDescription": "Popular weekly craft and curio market in Lusaka where independent artisans display copperwork, wooden carvings, textiles, and woven home decor.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
      "/src/assets/images/zambian_art_gallery_1796089528050.jpg"
    ]
  },
  {
    "rank": 20,
    "id": "top-20-kapishya-hot-springs",
    "name": "Kapishya Hot Springs",
    "rating": 4.7,
    "reviewCount": 32,
    "categoryLabel": "Hot Springs & Geysers",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Shiwa Ngandu, Muchinga Province",
    "shortDescription": "Crystal-clear natural geothermal springs bubbling along a palm-shaded sandy basin in northern Zambia beside the Mansha River near Shiwa Ngandu.",
    "imageUrl": "/src/assets/images/shiwa_ngandu_manor_1796089529514.jpg",
    "galleryImages": [
      "/src/assets/images/shiwa_ngandu_manor_1796089529514.jpg",
      "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg"
    ]
  },
  {
    "rank": 21,
    "id": "top-21-shiwa-ngandu",
    "name": "Shiwa Ngandu",
    "rating": 4.1,
    "reviewCount": 31,
    "categoryLabel": "Points of Interest & Landmarks",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Historical Sites",
      "Sights & Landmarks",
      "Religious Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "location": "Muchinga Province",
    "shortDescription": "Historic 1920s red-brick manor house, chapel, and private wildlife estate overlooking Lake Shiwa in northern Zambia’s peaceful highlands.",
    "imageUrl": "/src/assets/images/shiwa_ngandu_manor_1796089529514.jpg",
    "galleryImages": [
      "/src/assets/images/shiwa_ngandu_manor_1796089529514.jpg"
    ],
    "waysToExperience": [
      {
        "id": "exp-shiwa-manor-tour",
        "title": "Shiwa Ngandu Manor Estate & Hot Springs Visit",
        "duration": "Half-Day · Guided Heritage Walk",
        "price": 95,
        "unitLabel": "traveler",
        "bookingCategory": "culture"
      }
    ]
  },
  {
    "rank": 22,
    "id": "top-22-parays-game-ranch",
    "name": "Parays Game Ranch",
    "rating": 3.6,
    "reviewCount": 17,
    "categoryLabel": "Nature & Wildlife Areas",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Large groups",
      "Budget-friendly"
    ],
    "location": "Chisamba, Central Province",
    "shortDescription": "Accessible private game ranch north of Lusaka offering weekend bush walks, plains antelope sightings, and outdoor picnic areas.",
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 23,
    "id": "top-23-lusaka-collective",
    "name": "Lusaka Collective",
    "rating": 5,
    "reviewCount": 13,
    "categoryLabel": "Art Galleries",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Art Galleries",
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "location": "Lusaka, Lusaka Province",
    "shortDescription": "Curated Zambian design and contemporary craft collective highlighting locally made ceramics, textile fashion, woodcraft, and studio art.",
    "imageUrl": "/src/assets/images/zambian_art_gallery_1796089528050.jpg",
    "galleryImages": [
      "/src/assets/images/zambian_art_gallery_1796089528050.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
      "/src/assets/images/dining_lusaka_terrace_1795960069457.jpg"
    ]
  },
  {
    "rank": 24,
    "id": "top-24-munda-wanga",
    "name": "Munda Wanga Environmental Park",
    "rating": 3.2,
    "reviewCount": 62,
    "categoryLabel": "Parks",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Budget-friendly",
      "Large groups"
    ],
    "location": "Chilanga, Lusaka Province",
    "shortDescription": "Botanical gardens, wildlife sanctuary, and environmental education grounds south of Lusaka with shaded lawns and native flora.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg"
    ]
  },
  {
    "rank": 25,
    "id": "top-25-chishimba-falls",
    "name": "Chishimba Falls",
    "rating": 4.4,
    "reviewCount": 23,
    "categoryLabel": "Waterfalls",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Waterfalls",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Budget-friendly",
      "Solo travellers"
    ],
    "location": "Kasama, Northern Province",
    "shortDescription": "Three-tiered waterfall cascade along the Luombe River near Kasama surrounded by sacred rainforest, riverside rock pools, and walking trails.",
    "imageUrl": "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 26,
    "id": "top-26-parays-wildlife-sanctuary",
    "name": "Parays Game Farm Wildlife Sanctuary",
    "rating": 4.3,
    "reviewCount": 6,
    "categoryLabel": "Nature & Wildlife Areas",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Couples"
    ],
    "location": "Chisamba, Central Province",
    "shortDescription": "Quiet wildlife sanctuary north of Lusaka dedicated to native plains wildlife conservation, guided game drives, and open savanna scenery.",
    "imageUrl": "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg",
    "galleryImages": [
      "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg",
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 27,
    "id": "top-27-chimfunshi-wildlife-orphanage",
    "name": "Chimfunshi Wildlife Orphanage",
    "rating": 4.4,
    "reviewCount": 49,
    "categoryLabel": "Nature & Wildlife Areas",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Solo travellers",
      "Couples"
    ],
    "location": "Chingola, Copperbelt Province",
    "shortDescription": "One of the world’s largest dedicated chimpanzee sanctuaries set inside forested Copperbelt enclosures along the Kafue River.",
    "imageUrl": "/src/assets/images/chimfunshi_chimpanzees_1796089528681.jpg",
    "galleryImages": [
      "/src/assets/images/chimfunshi_chimpanzees_1796089528681.jpg",
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 28,
    "id": "top-28-kafue-national-park",
    "name": "Kafue National Park",
    "rating": 4.3,
    "reviewCount": 62,
    "categoryLabel": "National Parks",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Boat Tours & Water Sports",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Central / Southern / North-Western Provinces",
    "shortDescription": "Zambia’s oldest and largest national park spanning 22,400 sq km of Busanga floodplains, Kafue River channels, cheetahs, lions, and rare antelope.",
    "imageUrl": "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 29,
    "id": "top-29-kariba-dam",
    "name": "Kariba Dam",
    "rating": 4.1,
    "reviewCount": 35,
    "categoryLabel": "Dams",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Sights & Landmarks",
      "Historical Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Budget-friendly",
      "Large groups"
    ],
    "location": "Siavonga, Southern Province",
    "shortDescription": "Monumental hydroelectric concrete arch dam spanning Kariba Gorge, holding back expansive Lake Kariba with scenic viewpoints above Siavonga.",
    "imageUrl": "/src/assets/images/attraction_kariba_siavonga_1796082566244.jpg",
    "galleryImages": [
      "/src/assets/images/attraction_kariba_siavonga_1796082566244.jpg",
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ],
    "waysToExperience": [
      {
        "id": "exp-kariba-overlook",
        "title": "Kariba Dam Overlook & Siavonga Lakeshore Excursion",
        "duration": "3 Hours · Scenic Viewpoint Tour",
        "price": 45,
        "unitLabel": "traveler",
        "bookingCategory": "attractions"
      }
    ]
  },
  {
    "rank": 30,
    "id": "top-30-wayiwayi-art-studio",
    "name": "Wayiwayi Art Studio and Gallery",
    "rating": 4.9,
    "reviewCount": 24,
    "categoryLabel": "Art Galleries",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Art Galleries",
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Budget-friendly"
    ],
    "location": "Livingstone, Southern Province",
    "shortDescription": "Artist-run Livingstone studio and garden gallery founded by Zambian painters, showcasing vibrant local canvases, sculptures, and community art classes.",
    "imageUrl": "/src/assets/images/zambian_art_gallery_1796089528050.jpg",
    "galleryImages": [
      "/src/assets/images/zambian_art_gallery_1796089528050.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 31,
    "id": "top-31-railway-museum",
    "name": "Railway Museum",
    "rating": 3.7,
    "reviewCount": 84,
    "categoryLabel": "Specialty Museums",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Museums",
      "Historical Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Budget-friendly",
      "Solo travellers"
    ],
    "featuredReview": {
      "author": "LucelleS",
      "excerpt": "There is information about general Jewish history, customs and holocaust. The railway museum has original trains which..."
    },
    "imageUrl": "/src/assets/images/railway_museum_locomotive_1796090965704.jpg",
    "galleryImages": [
      "/src/assets/images/railway_museum_locomotive_1796090965704.jpg"
    ]
  },
  {
    "rank": 32,
    "id": "top-32-pazuri-place",
    "name": "PaZuri Place",
    "rating": 4.2,
    "reviewCount": 5,
    "categoryLabel": "Nature & Wildlife Areas",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Large groups",
      "Couples"
    ],
    "featuredReview": {
      "author": "NatashaC223",
      "excerpt": "Great for fishing. Refreshing swimming pool. And a well stocked bar. Guests are free to bring their own food, drinks..."
    },
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
      "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg",
      "/src/assets/images/dining_lusaka_terrace_1795960069457.jpg"
    ]
  },
  {
    "rank": 33,
    "id": "top-33-cathedral-holy-cross-lusaka",
    "name": "Cathedral of The Holy Cross Lusaka",
    "rating": 4.4,
    "reviewCount": 29,
    "categoryLabel": "Churches & Cathedrals",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Religious Sites",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Families with children",
      "Budget-friendly"
    ],
    "location": "Lusaka",
    "featuredReview": {
      "author": "mazhambic",
      "excerpt": "But one thing I do love about this place is the surrounding. It is well maintained and not hard to set a second glance..."
    },
    "experienceCount": 1,
    "imageUrl": "/src/assets/images/cathedral_holy_cross_lusaka_1796090965632.jpg",
    "galleryImages": [
      "/src/assets/images/cathedral_holy_cross_lusaka_1796090965632.jpg",
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 34,
    "id": "top-34-victoria-falls-river-safaris",
    "name": "Victoria Falls River Safaris",
    "rating": 4.5,
    "reviewCount": 39,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups"
    ],
    "shortDescription": "Experience the wide, winding river and the myriad of islands and channels above the Victoria Falls with us on the river safaris.",
    "imageUrl": "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
    "galleryImages": [
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 35,
    "id": "top-35-dag-hammarskjoeld-memorial",
    "name": "Dag Hammarskjoeld Memorial",
    "rating": 4.2,
    "reviewCount": 26,
    "categoryLabel": "Monuments & Statues",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Historical Sites",
      "Sights & Landmarks",
      "Museums"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Families with children",
      "Budget-friendly"
    ],
    "location": "Just outside of Ndola",
    "featuredReview": {
      "author": "abbytemfwe",
      "excerpt": "Just outside of Ndola, this is a great experience to learn about history right here. The tour guide was terrific, very..."
    },
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 36,
    "id": "top-36-lumangwe-falls",
    "name": "Lumangwe Falls",
    "rating": 5,
    "reviewCount": 13,
    "categoryLabel": "Waterfalls",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Waterfalls",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Budget-friendly"
    ],
    "featuredReview": {
      "author": "975emiliee",
      "excerpt": "We were the only ones camping at the falls and had the entire place to ourselves...it's truly like a mini vic falls..."
    },
    "imageUrl": "/src/assets/images/lumangwe_waterfall_zambia_1796090964990.jpg",
    "galleryImages": [
      "/src/assets/images/lumangwe_waterfall_zambia_1796090964990.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg"
    ]
  },
  {
    "rank": 37,
    "id": "top-37-lake-kashiba",
    "name": "Lake Kashiba",
    "rating": 4.6,
    "reviewCount": 8,
    "categoryLabel": "Bodies of Water",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Boat Tours & Water Sports",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Budget-friendly"
    ],
    "featuredReview": {
      "author": "pragati9",
      "excerpt": "The lake is beautiful, unspoilt, hardly any tourist/locals. It's surrounded from all sides with limestone rocks but there..."
    },
    "imageUrl": "/src/assets/images/lake_kashiba_limestone_1796090965237.jpg",
    "galleryImages": [
      "/src/assets/images/lake_kashiba_limestone_1796090965237.jpg"
    ]
  },
  {
    "rank": 38,
    "id": "top-38-copperbelt-museum",
    "name": "Copperbelt Museum",
    "rating": 3.4,
    "reviewCount": 21,
    "categoryLabel": "Specialty Museums",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Museums",
      "Historical Sites",
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Budget-friendly",
      "Solo travellers"
    ],
    "featuredReview": {
      "author": "cb1002014",
      "excerpt": "Small gift shop selling malachite jewellery, traditional crafts and copper bracelets. The museum is small but there are..."
    },
    "imageUrl": "/src/assets/images/zamrock_gemstones_crafts_1796090966848.jpg",
    "galleryImages": [
      "/src/assets/images/zamrock_gemstones_crafts_1796090966848.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 39,
    "id": "top-39-lake-bangweulu",
    "name": "Lake Bangweulu",
    "rating": 4.5,
    "reviewCount": 21,
    "categoryLabel": "Bodies of Water",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Boat Tours & Water Sports",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "featuredReview": {
      "author": "744gladysg",
      "excerpt": "The lake is therapeutic for the nature lovers it's a must visit."
    },
    "imageUrl": "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
    "galleryImages": [
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg"
    ]
  },
  {
    "rank": 40,
    "id": "top-40-chilenje-house",
    "name": "Chilenje House",
    "rating": 3.9,
    "reviewCount": 19,
    "categoryLabel": "Historic Sites",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Historical Sites",
      "Museums",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Budget-friendly",
      "Solo travellers"
    ],
    "featuredReview": {
      "author": "aminu-kano",
      "excerpt": "The tour guide was excellent in narrating the events masterminded from this historic rendezvous of one of Africa's..."
    },
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 41,
    "id": "top-41-kundalila-falls",
    "name": "Kundalila Falls",
    "rating": 4.1,
    "reviewCount": 11,
    "categoryLabel": "Waterfalls",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Waterfalls",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Budget-friendly"
    ],
    "location": "Serenje to Mpika Road (T2)",
    "featuredReview": {
      "author": "pragati9",
      "excerpt": "There is a board on the left of road from Serenje to Mpika (T2) to direct you to the side road towards the falls."
    },
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg"
    ]
  },
  {
    "rank": 42,
    "id": "top-42-mukuni-park-curio-market",
    "name": "Mukuni Park Curio Market",
    "rating": 4.1,
    "reviewCount": 9,
    "categoryLabel": "Flea & Street Markets",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Shopping",
      "Art Galleries"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Budget-friendly",
      "Solo travellers",
      "Couples"
    ],
    "location": "Livingstone",
    "featuredReview": {
      "author": "208erwinh",
      "excerpt": "Located on the main street of Livingstone, the walkway is covered of the street vendors area. No hassle, no pushing to..."
    },
    "experienceCount": 5,
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
      "/src/assets/images/zambian_art_gallery_1796089528050.jpg",
      "/src/assets/images/zamrock_gemstones_crafts_1796090966848.jpg"
    ]
  },
  {
    "rank": 43,
    "id": "top-43-levy-shopping-mall",
    "name": "Levy Shopping Mall",
    "rating": 4.5,
    "reviewCount": 2,
    "categoryLabel": "Shopping Malls",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Shopping",
      "Nightlife"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Large groups",
      "Budget-friendly"
    ],
    "location": "Lusaka",
    "shortDescription": "Beautiful Shopping Mall located in the heart of Lusaka.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
      "/src/assets/images/dining_lusaka_terrace_1795960069457.jpg"
    ]
  },
  {
    "rank": 44,
    "id": "top-44-zambezi-river",
    "name": "Zambezi River",
    "rating": 4.9,
    "reviewCount": 34,
    "categoryLabel": "Bodies of Water",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "featuredReview": {
      "author": "LilibethHorne",
      "excerpt": "A trip to the Victoria Falls was also arranged you can stroll around and enjoy the wonderful, spectacular views or take..."
    },
    "experienceCount": 8,
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg"
    ]
  },
  {
    "rank": 45,
    "id": "top-45-mutanda-falls",
    "name": "Mutanda Falls",
    "rating": 4,
    "reviewCount": 7,
    "categoryLabel": "Waterfalls",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Waterfalls",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Budget-friendly"
    ],
    "location": "Near Mutanda",
    "shortDescription": "It is a small waterfall on Mutanda River, located near Mutanda.",
    "imageUrl": "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg"
    ]
  },
  {
    "rank": 46,
    "id": "top-46-jame-mosque",
    "name": "Jame Mosque",
    "rating": 4.3,
    "reviewCount": 11,
    "categoryLabel": "Religious Sites",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Religious Sites",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Budget-friendly"
    ],
    "featuredReview": {
      "author": "TAMAN1951",
      "excerpt": "A monument to the Muslim faith. Very attractive and an asset to the area. Very near the government complex and worth a..."
    },
    "imageUrl": "/src/assets/images/jame_mosque_lusaka_1796090965838.jpg",
    "galleryImages": [
      "/src/assets/images/jame_mosque_lusaka_1796090965838.jpg",
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 47,
    "id": "top-47-kalambo-falls",
    "name": "Kalambo Falls",
    "rating": 4.3,
    "reviewCount": 11,
    "categoryLabel": "Waterfalls",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Waterfalls",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Budget-friendly"
    ],
    "location": "20 km from Mbala",
    "featuredReview": {
      "author": "sivananthank",
      "excerpt": "This is the second highest waterfall in Africa. It's about 20Km from Mbala, going through the scenic villages and thick..."
    },
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 48,
    "id": "top-48-ngonye-falls",
    "name": "Ngonye Falls",
    "rating": 4.8,
    "reviewCount": 6,
    "categoryLabel": "Waterfalls",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Waterfalls",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "South of Sioma",
    "featuredReview": {
      "author": "HenrietteK007",
      "excerpt": "The falls are located just south of the village of Sioma, the thundering waterfall is an exciting day trip. Although..."
    },
    "imageUrl": "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg"
    ]
  },
  {
    "rank": 49,
    "id": "top-49-lake-tanganyika",
    "name": "Lake Tanganyika",
    "rating": 4.8,
    "reviewCount": 5,
    "categoryLabel": "Bodies of Water",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Boat Tours & Water Sports",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "featuredReview": {
      "author": "pragati9",
      "excerpt": "How can anyone review a lake, that too a lake as magnificent as Tanganyika."
    },
    "imageUrl": "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
    "galleryImages": [
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg"
    ]
  },
  {
    "rank": 50,
    "id": "top-50-liuwa-plain-np",
    "name": "Liuwa Plain National Park",
    "rating": 4.8,
    "reviewCount": 13,
    "categoryLabel": "Nature & Wildlife Areas",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "shortDescription": "It is in Liuwa Plain National Park that one of the most glorious wildlife spectacles on the planet can be seen: the second largest wildebeest migration in Africa. An icon of Africa's conservation...",
    "experienceCount": 2,
    "imageUrl": "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 51,
    "id": "top-51-chifwema-arboretum",
    "name": "Chifwema Arboretum",
    "rating": 5,
    "reviewCount": 2,
    "categoryLabel": "Gardens",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "imageUrl": "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg",
    "galleryImages": [
      "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg",
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg"
    ]
  },
  {
    "rank": 52,
    "id": "top-52-mumbuluma-falls",
    "name": "Mumbuluma Falls",
    "rating": 5,
    "reviewCount": 3,
    "categoryLabel": "Waterfalls",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Waterfalls",
      "Nature & Parks",
      "Historical Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Couples",
      "Budget-friendly"
    ],
    "location": "33 km from Mansa",
    "shortDescription": "Mumbuluma Falls consists of two cascading waterfalls on the Mumbuluma River, situated approximately 33 km from Mansa. The location also features Early Iron Age engravings on flat stone tablets.",
    "featuredReview": {
      "author": "531benedictk",
      "excerpt": "An interesting and refreshing place to be. The cool showers under that water canopy cools you off. The many braai..."
    },
    "imageUrl": "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg"
    ]
  },
  {
    "rank": 53,
    "id": "top-53-choma-museum-and-crafts",
    "name": "The Choma Museum and Crafts Centre",
    "rating": 4.3,
    "reviewCount": 17,
    "categoryLabel": "Natural History Museums",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Museums",
      "Shopping",
      "Historical Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Budget-friendly",
      "Solo travellers"
    ],
    "location": "Choma",
    "featuredReview": {
      "author": "Mohnomishe",
      "excerpt": "At the back of the premises there's a nice shaded area with a couple of food stalls serving local fare and cool..."
    },
    "experienceCount": 1,
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 54,
    "id": "top-54-freedom-statue",
    "name": "Freedom Statue",
    "rating": 3.5,
    "reviewCount": 6,
    "categoryLabel": "Monuments & Statues",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Sights & Landmarks",
      "Historical Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Budget-friendly",
      "Families with children"
    ],
    "featuredReview": {
      "author": "TAMAN1951",
      "excerpt": "Not a tremendous structure but well done. Located in front of the government office in a park like setting. Easy access..."
    },
    "experienceCount": 3,
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 55,
    "id": "top-55-mulungushi-conference-centre",
    "name": "Mulungushi International Conference Centre",
    "rating": 3.7,
    "reviewCount": 6,
    "categoryLabel": "Convention Centers",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Large groups"
    ],
    "shortDescription": "Mulungushi International Conference Centre (MICC) offers a wide range of business and meeting services and is a venue for conferences and events.",
    "imageUrl": "/src/assets/images/events_conference_venue_1795999572576.jpg",
    "galleryImages": [
      "/src/assets/images/events_conference_venue_1795999572576.jpg",
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
      "/src/assets/images/dining_lusaka_terrace_1795960069457.jpg"
    ]
  },
  {
    "rank": 56,
    "id": "top-56-henry-tayali-gallery",
    "name": "The Henry Tayali Gallery",
    "rating": 4,
    "reviewCount": 4,
    "categoryLabel": "Art Galleries",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Art Galleries",
      "Museums"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Budget-friendly"
    ],
    "imageUrl": "/src/assets/images/zambian_art_gallery_1796089528050.jpg",
    "galleryImages": [
      "/src/assets/images/zambian_art_gallery_1796089528050.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 57,
    "id": "top-57-zamrock-gems-and-crafts",
    "name": "Zamrock Gems And Crafts",
    "rating": 5,
    "reviewCount": 3,
    "categoryLabel": "Art Galleries",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Art Galleries",
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "shortDescription": "Handcrafted Zambian jewellery, ethically sourced gemstones and unique designs.",
    "imageUrl": "/src/assets/images/zamrock_gemstones_crafts_1796090966848.jpg",
    "galleryImages": [
      "/src/assets/images/zamrock_gemstones_crafts_1796090966848.jpg",
      "/src/assets/images/zambian_art_gallery_1796089528050.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 58,
    "id": "top-58-mwela-rock-paintings",
    "name": "Mwela Rock Paintings",
    "rating": 3.5,
    "reviewCount": 6,
    "categoryLabel": "Historic Sites",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Historical Sites",
      "Sights & Landmarks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Budget-friendly",
      "Families with children"
    ],
    "featuredReview": {
      "author": "pragati9",
      "excerpt": "Anyway the sky was overcast so we enjoyed walking in the area and marvelling at the human resilience and intelligence."
    },
    "imageUrl": "/src/assets/images/nachikufu_caves_zambia_1796149130818.jpg",
    "galleryImages": [
      "/src/assets/images/nachikufu_caves_zambia_1796149130818.jpg"
    ]
  },
  {
    "rank": 59,
    "id": "top-59-mulungushi-dam",
    "name": "Mulungushi Dam",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Dams",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Sights & Landmarks",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Approximately 60 km from Kabwe town",
    "featuredReview": {
      "author": "amishd86",
      "excerpt": "A must-see gem approximately 60 km from Kabwe town. The dam is great for fishermen and there's hidden falls and gorges for the..."
    },
    "imageUrl": "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg"
    ]
  },
  {
    "rank": 60,
    "id": "top-60-national-art-gallery-livingstone",
    "name": "The National Art Gallery, Livingstone",
    "rating": 4.1,
    "reviewCount": 7,
    "categoryLabel": "Art Galleries",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Art Galleries",
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Budget-friendly"
    ],
    "location": "Livingstone",
    "featuredReview": {
      "author": "Gibberis",
      "excerpt": "We bought a couple of prints but the conversation and chatting was the real bonus..."
    },
    "experienceCount": 2,
    "imageUrl": "/src/assets/images/zambian_art_gallery_1796089528050.jpg",
    "galleryImages": [
      "/src/assets/images/zambian_art_gallery_1796089528050.jpg",
      "/src/assets/images/zamrock_gemstones_crafts_1796090966848.jpg"
    ]
  },
  {
    "rank": 61,
    "id": "top-61-bangweulu-wetlands",
    "name": "Bangweulu Wetlands",
    "rating": 4.5,
    "reviewCount": 8,
    "categoryLabel": "Nature & Wildlife Areas",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities",
      "Boat Tours & Water Sports"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "shortDescription": "A remarkable wetland ecosystem known for its rich birdlife, wildlife and opportunities to spot the rare Shoebill.",
    "imageUrl": "/src/assets/images/bangweulu_wetlands_shoebill_1796146398538.jpg",
    "galleryImages": [
      "/src/assets/images/bangweulu_wetlands_shoebill_1796146398538.jpg",
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg"
    ]
  },
  {
    "rank": 62,
    "id": "top-62-luangwa-river",
    "name": "Luangwa River",
    "rating": 5,
    "reviewCount": 8,
    "categoryLabel": "Bodies of Water",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "shortDescription": "A scenic river offering beautiful natural landscapes, boat cruises and opportunities to experience local fishing culture.",
    "imageUrl": "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
    "galleryImages": [
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg"
    ]
  },
  {
    "rank": 63,
    "id": "top-63-st-ignatius-parish-youths",
    "name": "St. Ignatius Parish Youths",
    "rating": 4.5,
    "reviewCount": 4,
    "categoryLabel": "Churches & Cathedrals",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Religious Sites",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Large groups",
      "Solo travellers",
      "Budget-friendly"
    ],
    "shortDescription": "A welcoming religious destination known for its vibrant congregation, inspiring sermons and exceptional choir.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 64,
    "id": "top-64-railway-gateway-jewish-museum",
    "name": "Railway & Gateway Jewish Museum",
    "rating": 3.9,
    "reviewCount": 15,
    "categoryLabel": "Specialty Museums",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Museums",
      "Historical Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Budget-friendly",
      "Solo travellers"
    ],
    "shortDescription": "A museum exploring the history of Jewish communities in Zambia, including their arrival, settlement and contributions.",
    "imageUrl": "/src/assets/images/railway_museum_locomotive_1796090965704.jpg",
    "galleryImages": [
      "/src/assets/images/railway_museum_locomotive_1796090965704.jpg"
    ]
  },
  {
    "rank": 65,
    "id": "top-65-ntumbachushi-falls",
    "name": "Ntumbachushi Falls",
    "rating": 4.8,
    "reviewCount": 4,
    "categoryLabel": "Waterfalls",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Waterfalls",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers",
      "Budget-friendly"
    ],
    "location": "Luapula Province",
    "shortDescription": "Spectacular twin waterfalls on the Ng'ona River in Luapula Province, surrounded by beautiful vegetation, trails and swimming areas.",
    "imageUrl": "/src/assets/images/lumangwe_waterfall_zambia_1796090964990.jpg",
    "galleryImages": [
      "/src/assets/images/lumangwe_waterfall_zambia_1796090964990.jpg"
    ]
  },
  {
    "rank": 66,
    "id": "top-66-kazungula-ferry",
    "name": "Kazungula Ferry",
    "rating": 3.3,
    "reviewCount": 29,
    "categoryLabel": "Ferries",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Large groups",
      "Budget-friendly"
    ],
    "shortDescription": "A historic river crossing connecting Zambia and Botswana, near the impressive Kazungula Bridge.",
    "imageUrl": "/src/assets/images/kazungula_ferry_bridge_1796146399164.jpg",
    "galleryImages": [
      "/src/assets/images/kazungula_ferry_bridge_1796146399164.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 67,
    "id": "top-67-mukuyu-tree-national-monument",
    "name": "Mukuyu Tree National Monument (The Big Tree)",
    "categoryLabel": "Monuments & Statues",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Sights & Landmarks",
      "Historical Sites",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Budget-friendly",
      "Solo travellers"
    ],
    "shortDescription": "Also known locally as the Mukuyu or Fig Tree, this historic natural monument stands along Freedom Way in Kabwe, approximately one kilometre from the Kabwe Civic Centre. The site historically served as an assembly point for donkeys and caravans travelling north and north-east when Broken Hill was an important railway terminus.",
    "imageUrl": "/src/assets/images/mukuyu_big_tree_kabwe_1796146399498.jpg",
    "galleryImages": [
      "/src/assets/images/mukuyu_big_tree_kabwe_1796146399498.jpg"
    ],
    "location": "Kabwe"
  },
  {
    "rank": 68,
    "id": "top-68-the-chena-art-gallery",
    "name": "The Chena Art Gallery (Chena Art House)",
    "rating": 4,
    "reviewCount": 1,
    "categoryLabel": "Art Galleries",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Art Galleries",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Nkwashi",
    "shortDescription": "An art gallery and creative space at Nkwashi featuring local artwork, an artist's interpretation of the Nkwashi Dam, an artist-in-residence programme, and outdoor visitor experiences.",
    "imageUrl": "/src/assets/images/zambian_art_gallery_1796089528050.jpg",
    "galleryImages": [
      "/src/assets/images/zambian_art_gallery_1796089528050.jpg"
    ],
    "verificationNote": "Confirm whether wildlife-encounter references belong to the Nkwashi gallery site"
  },
  {
    "rank": 69,
    "id": "top-69-chitenge-shop-kanzu",
    "name": "Chitenge Shop – Kanzu Inv Ltd",
    "categoryLabel": "Antique Shops",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Budget-friendly",
      "Solo travellers",
      "Families with children"
    ],
    "shortDescription": "A shopping destination offering affordable Chitenge fabrics, outfits and textile collections.",
    "imageUrl": "/src/assets/images/chitenge_fabrics_shop_zambia_1796146399659.jpg",
    "galleryImages": [
      "/src/assets/images/chitenge_fabrics_shop_zambia_1796146399659.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
      "/src/assets/images/zambian_art_gallery_1796089528050.jpg"
    ],
    "verificationNote": "Distinct registered entity (Kanzu Inv Ltd); check relationship with Chitenge Shop – Luskar Inv Ltd"
  },
  {
    "rank": 70,
    "id": "top-70-great-escape",
    "name": "Great Escape",
    "rating": 5,
    "reviewCount": 2,
    "categoryLabel": "Game & Entertainment Centers",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nightlife",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Large groups",
      "Couples"
    ],
    "location": "Lusaka",
    "shortDescription": "A modern entertainment and recreation centre in Lusaka offering bowling, virtual reality games, racing games and family activities.",
    "imageUrl": "/src/assets/images/great_escape_bowling_lusaka_1796146399370.jpg",
    "galleryImages": [
      "/src/assets/images/great_escape_bowling_lusaka_1796146399370.jpg"
    ]
  },
  {
    "rank": 71,
    "id": "top-71-moto-moto-museum",
    "name": "Moto Moto Museum",
    "rating": 3.8,
    "reviewCount": 6,
    "categoryLabel": "Specialty Museums",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Museums",
      "Historical Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Budget-friendly",
      "Solo travellers"
    ],
    "shortDescription": "A cultural and historical museum showcasing Zambian traditions, tribal heritage, music, food, languages and traditional practices.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 72,
    "id": "top-72-akabashi-bar-and-campsite",
    "name": "Akabashi Bar and Campsite",
    "rating": 4,
    "reviewCount": 1,
    "categoryLabel": "Nature & Wildlife Areas",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities",
      "Nightlife"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Large groups",
      "Couples",
      "Budget-friendly"
    ],
    "shortDescription": "An outdoor destination offering camping, wildlife encounters and opportunities to experience nature.",
    "imageUrl": "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg",
    "galleryImages": [
      "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg",
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ]
  },
  {
    "rank": 73,
    "id": "top-73-prayer-mountain",
    "name": "Prayer Mountain",
    "categoryLabel": "Hiking Trails",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Outdoor Activities",
      "Nature & Parks",
      "Religious Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Large groups",
      "Budget-friendly"
    ],
    "shortDescription": "Also known as Kafulamase Mountain, a mountain destination associated with hiking, prayer and outdoor exploration.",
    "imageUrl": "/src/assets/images/mukuyu_big_tree_kabwe_1796146399498.jpg",
    "galleryImages": [
      "/src/assets/images/mukuyu_big_tree_kabwe_1796146399498.jpg"
    ],
    "verificationNote": "Exact location & trail access to be verified"
  },
  {
    "rank": 74,
    "id": "top-74-mukuni-big-five-walking-with-lions",
    "name": "Mukuni Big Five – Walking with Lions",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Parks",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups"
    ],
    "shortDescription": "A wildlife attraction offering visitors an opportunity to experience guided lion encounters.",
    "imageUrl": "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 75,
    "id": "top-75-southern-africa-freedom-trail",
    "name": "Southern Africa Freedom Trail",
    "rating": 4,
    "reviewCount": 2,
    "categoryLabel": "Hiking Trails",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Historical Sites",
      "Outdoor Activities",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Families with children",
      "Budget-friendly"
    ],
    "location": "Lusaka",
    "shortDescription": "A historical walking trail through Lusaka exploring locations associated with the liberation struggles of Southern African countries.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 76,
    "id": "top-76-the-night-encounter",
    "name": "The Night Encounter",
    "rating": 5,
    "reviewCount": 3,
    "categoryLabel": "Nature & Wildlife Areas",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities",
      "Nightlife"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "shortDescription": "A guided nocturnal wildlife experience featuring nighttime drives and opportunities to experience Africa's nocturnal animals.",
    "imageUrl": "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg"
    ]
  },
  {
    "rank": 77,
    "id": "top-77-kabwata-cultural-village",
    "name": "Kabwata Cultural Village",
    "rating": 3.6,
    "reviewCount": 115,
    "categoryLabel": "Specialty & Gift Shops",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Shopping",
      "Art Galleries",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Budget-friendly",
      "Solo travellers",
      "Families with children"
    ],
    "shortDescription": "A cultural marketplace where visitors can discover traditional Zambian crafts, wooden carvings, souvenirs and local artisans.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
      "/src/assets/images/chitenge_fabrics_shop_zambia_1796146399659.jpg",
      "/src/assets/images/zambian_art_gallery_1796089528050.jpg"
    ]
  },
  {
    "rank": 78,
    "id": "top-78-nyambwezu-falls",
    "name": "Nyambwezu Falls",
    "rating": 4,
    "reviewCount": 2,
    "categoryLabel": "Waterfalls",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Waterfalls",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Budget-friendly"
    ],
    "shortDescription": "A scenic waterfall destination surrounded by natural landscapes.",
    "imageUrl": "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg"
    ]
  },
  {
    "rank": 79,
    "id": "top-79-chitenge-collections",
    "name": "Chitenge Collections",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Department Stores",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Shopping",
      "Art Galleries"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Budget-friendly"
    ],
    "location": "Livingstone",
    "shortDescription": "A Livingstone-based craft and textile shop offering ready-to-wear Chitenge outfits and locally inspired crafts.",
    "imageUrl": "/src/assets/images/chitenge_fabrics_shop_zambia_1796146399659.jpg",
    "galleryImages": [
      "/src/assets/images/chitenge_fabrics_shop_zambia_1796146399659.jpg",
      "/src/assets/images/zamrock_gemstones_crafts_1796090966848.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 80,
    "id": "top-80-zambezi-eco-adventures",
    "name": "Zambezi Eco Adventures",
    "rating": 4.4,
    "reviewCount": 75,
    "categoryLabel": "Canyons",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Outdoor Activities",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Batoka Gorge",
    "shortDescription": "An adventure destination in Batoka Gorge offering activities such as abseiling, rap jumping, ziplining, flying fox and gorge swings.",
    "imageUrl": "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 81,
    "id": "top-81-oliver-tambo-heritage-house",
    "name": "Oliver Tambo Heritage House",
    "categoryLabel": "History Museums",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Museums",
      "Historical Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Families with children",
      "Budget-friendly"
    ],
    "shortDescription": "A historical attraction associated with Oliver Tambo and Southern African liberation history.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 82,
    "id": "top-82-livingstone-island-by-green-safaris",
    "name": "Livingstone Island by Green Safaris",
    "rating": 4.8,
    "reviewCount": 513,
    "categoryLabel": "Walking Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Outdoor Activities",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "shortDescription": "An extraordinary island experience located at the edge of Victoria Falls, accessible by boat through the Zambezi River channels.",
    "imageUrl": "/src/assets/images/attraction_devils_pool_1796082565000.jpg",
    "galleryImages": [
      "/src/assets/images/attraction_devils_pool_1796082565000.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg"
    ]
  },
  {
    "rank": 83,
    "id": "top-83-david-livingstone-memorial",
    "name": "David Livingstone Memorial",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Monuments & Statues",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Historical Sites",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Families with children",
      "Budget-friendly"
    ],
    "shortDescription": "A historical monument commemorating the Scottish explorer and missionary David Livingstone.",
    "imageUrl": "/src/assets/images/dag_hammarskjold_memorial_ndola_1796381256086.jpg",
    "galleryImages": [
      "/src/assets/images/dag_hammarskjold_memorial_ndola_1796381256086.jpg"
    ]
  },
  {
    "rank": 84,
    "id": "top-84-victoria-falls-mosi-oa-tunya",
    "name": "Victoria Falls, Mosi-Oa-Tunya",
    "rating": 5,
    "reviewCount": 2,
    "categoryLabel": "Waterfalls",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Waterfalls",
      "Nature & Parks",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "shortDescription": "One of the world's most spectacular waterfalls, renowned for its immense water cascades, dramatic scenery and natural beauty.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/attraction_devils_pool_1796082565000.jpg",
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg"
    ]
  },
  {
    "rank": 85,
    "id": "top-85-radian-retail-park",
    "name": "Radian Retail Park",
    "rating": 1,
    "reviewCount": 1,
    "categoryLabel": "Shopping Malls",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Budget-friendly"
    ],
    "shortDescription": "A shopping destination specialising in electronics, appliances and related services.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
      "/src/assets/images/dining_lusaka_terrace_1795960069457.jpg"
    ]
  },
  {
    "rank": 86,
    "id": "top-86-manda-hill",
    "name": "Manda Hill",
    "rating": 4.1,
    "reviewCount": 74,
    "categoryLabel": "Specialty & Gift Shops",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Shopping",
      "Nightlife"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Large groups",
      "Budget-friendly"
    ],
    "location": "Lusaka",
    "shortDescription": "A modern shopping destination in Lusaka offering retail outlets, restaurants and entertainment.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
      "/src/assets/images/dining_lusaka_terrace_1795960069457.jpg"
    ]
  },
  {
    "rank": 87,
    "id": "top-87-chitenge-shop-luskar",
    "name": "Chitenge Shop – Luskar Inv Ltd",
    "categoryLabel": "Specialty & Gift Shops",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Budget-friendly",
      "Solo travellers",
      "Couples"
    ],
    "shortDescription": "A retail destination offering contemporary Chitenge clothing and fabric collections.",
    "imageUrl": "/src/assets/images/chitenge_fabrics_shop_zambia_1796146399659.jpg",
    "galleryImages": [
      "/src/assets/images/chitenge_fabrics_shop_zambia_1796146399659.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
      "/src/assets/images/zamrock_gemstones_crafts_1796090966848.jpg"
    ],
    "verificationNote": "Distinct registered entity (Luskar Inv Ltd); check relationship with Chitenge Shop – Kanzu Inv Ltd"
  },
  {
    "rank": 88,
    "id": "top-89-kasama-cathedral",
    "name": "Kasama Cathedral",
    "rating": 3,
    "reviewCount": 1,
    "categoryLabel": "Churches & Cathedrals",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Religious Sites",
      "Historical Sites",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Families with children",
      "Budget-friendly"
    ],
    "location": "Kasama",
    "shortDescription": "One of Zambia's historic cathedrals, recognised for preserving its traditional architectural character.",
    "imageUrl": "/src/assets/images/kasama_cathedral_zambia_1796146399446.jpg",
    "galleryImages": [
      "/src/assets/images/kasama_cathedral_zambia_1796146399446.jpg"
    ]
  },
  {
    "rank": 89,
    "id": "top-90-sherway-gardens",
    "name": "Sherway Gardens",
    "categoryLabel": "Shopping Malls",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Shopping",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Couples",
      "Large groups"
    ],
    "shortDescription": "A shopping and leisure destination featuring retail experiences and landscaped surroundings.",
    "imageUrl": "/src/assets/images/zambia_organic_farm_gardens_1796149134523.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_organic_farm_gardens_1796149134523.jpg"
    ],
    "verificationNote": "Location & Zambian directory fit to be verified"
  },
  {
    "rank": 90,
    "id": "top-91-kabwelume-falls",
    "name": "Kabwelume Falls",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Waterfalls",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Waterfalls",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "verificationNote": "Exact province & access status to be verified",
    "shortDescription": "A beautiful waterfall attraction near Lumangwe Falls, praised by visitors for its impressive scenery and natural beauty.",
    "imageUrl": "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg"
    ]
  },
  {
    "rank": 91,
    "id": "top-92-dingis-gardens",
    "name": "Dingi's Gardens",
    "categoryLabel": "Gardens",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Farms & Gardens",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Large groups",
      "Families with children",
      "Couples"
    ],
    "verificationNote": "Location & operating details to be verified",
    "shortDescription": "An events and outdoor recreation venue hosting weddings, parties, corporate functions, music shows and other activities. Facilities and services mentioned include a swimming pool, braai and grill, and jumping activities.",
    "imageUrl": "/src/assets/images/zambia_organic_farm_gardens_1796149134523.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_organic_farm_gardens_1796149134523.jpg"
    ]
  },
  {
    "rank": 92,
    "id": "top-93-chipoma-falls",
    "name": "Chipoma Falls",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Waterfalls",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Waterfalls",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Budget-friendly"
    ],
    "verificationNote": "Exact location & access details to be verified",
    "shortDescription": "A natural waterfall attraction offering visitors an opportunity to appreciate Zambia's scenic landscapes.",
    "imageUrl": "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg"
    ]
  },
  {
    "rank": 93,
    "id": "top-94-simbeltaxiandtour",
    "name": "Simbeltaxiandtour",
    "rating": 4.9,
    "reviewCount": 37,
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "A transport service based in Livingstone, offering reliable, professional and safe driving services for airport transfers, local transportation and nearby day trips.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 94,
    "id": "top-95-batoka-gorge",
    "name": "Batoka Gorge",
    "categoryLabel": "Geologic Formations",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Downstream from Victoria Falls (Zambia–Zimbabwe border)",
    "shortDescription": "A dramatic gorge downstream from Victoria Falls, forming part of the border between Zambia and Zimbabwe. Known for its spectacular scenery and challenging white-water rafting opportunities.",
    "imageUrl": "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
      "/src/assets/images/batoka_sky_helicopter_falls_1796149132621.jpg",
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg"
    ]
  },
  {
    "rank": 95,
    "id": "top-96-chiawa-camp-and-old-mindoro",
    "name": "Chiawa Camp & Old Mindoro",
    "rating": 5,
    "reviewCount": 2,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Lower Zambezi region",
    "shortDescription": "A safari camp in the Lower Zambezi region, offering tented accommodation, guided wildlife experiences, attentive hospitality and dining in a natural setting.",
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg"
    ]
  },
  {
    "rank": 96,
    "id": "top-97-umar-al-farooq-mosque",
    "name": "Umar Al-Farooq Mosque",
    "categoryLabel": "Religious Sites",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Religious Sites",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Families with children"
    ],
    "verificationNote": "Location & visiting hours to be verified",
    "shortDescription": "A religious site and place of worship listed among Zambia's visitor attractions.",
    "imageUrl": "/src/assets/images/jame_mosque_lusaka_1796090965838.jpg",
    "galleryImages": [
      "/src/assets/images/jame_mosque_lusaka_1796090965838.jpg"
    ]
  },
  {
    "rank": 97,
    "id": "top-98-nachikufu-caves",
    "name": "Nachikufu Caves",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Points of Interest & Landmarks",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Historical Sites",
      "Sights & Landmarks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Families with children",
      "Budget-friendly"
    ],
    "verificationNote": "Location & caretaker hours to be verified",
    "shortDescription": "A historical cave site associated with Stone Age habitation. Visitors can explore the caves and learn about early human settlement with guidance from local caretakers.",
    "imageUrl": "/src/assets/images/nachikufu_caves_zambia_1796149130818.jpg",
    "galleryImages": [
      "/src/assets/images/nachikufu_caves_zambia_1796149130818.jpg"
    ]
  },
  {
    "rank": 98,
    "id": "top-99-the-bush-spa",
    "name": "The Bush-Spa",
    "rating": 4.9,
    "reviewCount": 129,
    "categoryLabel": "Spas",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Spas & Wellness",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "location": "South Luangwa National Park",
    "shortDescription": "A bush spa in South Luangwa National Park, offering wellness and relaxation experiences in a natural indigenous setting, including massage and Thai yoga sessions.",
    "imageUrl": "/src/assets/images/wellness_riverside_spa_1795999573079.jpg",
    "galleryImages": [
      "/src/assets/images/wellness_riverside_spa_1795999573079.jpg",
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ]
  },
  {
    "rank": 99,
    "id": "top-100-protect-the-pangolins",
    "name": "Protect the Pangolins",
    "categoryLabel": "Nature & Wildlife Areas",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Families with children",
      "Couples"
    ],
    "verificationNote": "Location & visitor access to be verified",
    "shortDescription": "A conservation-focused attraction associated with pangolin protection and wildlife awareness.",
    "imageUrl": "/src/assets/images/zambia_pangolin_conservation_1796149131210.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_pangolin_conservation_1796149131210.jpg",
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
      "/src/assets/images/chimfunshi_chimpanzees_1796089528681.jpg"
    ]
  },
  {
    "rank": 100,
    "id": "top-101-new-soweto-market",
    "name": "New Soweto Market",
    "rating": 3.8,
    "reviewCount": 18,
    "categoryLabel": "Specialty & Gift Shops",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Budget-friendly",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Lusaka",
    "shortDescription": "A vibrant market in Lusaka where visitors can explore a wide variety of affordable goods, clothing, shoes and locally traded products while experiencing everyday Zambian market culture.",
    "imageUrl": "/src/assets/images/new_soweto_market_lusaka_1796149131676.jpg",
    "galleryImages": [
      "/src/assets/images/new_soweto_market_lusaka_1796149131676.jpg",
      "/src/assets/images/chitenge_fabrics_shop_zambia_1796146399659.jpg",
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 101,
    "id": "top-102-mambilima-falls",
    "name": "Mambilima Falls",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Waterfalls",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Waterfalls",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Budget-friendly"
    ],
    "verificationNote": "Exact location & access details to be verified",
    "shortDescription": "A natural waterfall attraction in Zambia.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 102,
    "id": "top-103-sioma-ngwezi-national-park",
    "name": "Sioma Ngwezi National Park",
    "categoryLabel": "National Parks",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Western Zambia",
    "shortDescription": "A national park in Western Zambia, offering opportunities to discover the country's natural landscapes and wildlife.",
    "imageUrl": "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg"
    ]
  },
  {
    "rank": 103,
    "id": "top-104-bonanza-golf-course",
    "name": "Bonanza Golf Course",
    "rating": 4.5,
    "reviewCount": 2,
    "categoryLabel": "Golf Courses",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Bonanza Residential Community Estate, northeast of Lusaka",
    "shortDescription": "A golf course situated within Bonanza Residential Community Estate, northeast of Lusaka. Designed by Peter Matkovich and signed by Louis van der Walt, it offers a golfing experience for residents and visitors.",
    "imageUrl": "/src/assets/images/bonanza_golf_course_lusaka_1796149133421.jpg",
    "galleryImages": [
      "/src/assets/images/bonanza_golf_course_lusaka_1796149133421.jpg",
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 104,
    "id": "top-105-sts-peter-and-paul-catholic-church",
    "name": "Sts Peter and Paul Catholic Church",
    "categoryLabel": "Churches & Cathedrals",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Religious Sites",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Location & visiting details to be verified",
    "shortDescription": "A Catholic church and religious place of interest.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 105,
    "id": "top-106-lwizi-eco-safaris-and-adventure-tours",
    "name": "Lwizi Eco Safaris And Adventure Tours",
    "rating": 5,
    "reviewCount": 520,
    "categoryLabel": "Walking Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities",
      "Nature & Parks"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Victoria Falls / Mosi-oa-Tunya National Park",
    "shortDescription": "A tour and safari operator offering guided Victoria Falls tours, game drives in Mosi-oa-Tunya National Park in Zambia and safari experiences in Chobe National Park in Botswana.",
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 106,
    "id": "top-107-loctaguna-organics",
    "name": "Loctaguna Organics",
    "categoryLabel": "Farms",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Farms & Gardens"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Couples",
      "Solo travellers"
    ],
    "verificationNote": "Location & operating status to be verified",
    "shortDescription": "An organic farming destination.",
    "imageUrl": "/src/assets/images/zambia_organic_farm_gardens_1796149134523.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_organic_farm_gardens_1796149134523.jpg"
    ]
  },
  {
    "rank": 107,
    "id": "top-108-nalupembe-falls",
    "name": "Nalupembe Falls",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Waterfalls",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Waterfalls",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Budget-friendly"
    ],
    "verificationNote": "Exact location & access details to be verified",
    "shortDescription": "A natural waterfall attraction surrounded by Zambia's scenic landscapes.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 108,
    "id": "top-109-namakaus-health-spa",
    "name": "Namakau's Health Spa",
    "rating": 4.9,
    "reviewCount": 23,
    "categoryLabel": "Spas",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Spas & Wellness"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "verificationNote": "Location & operating hours to be verified",
    "shortDescription": "A wellness and beauty spa offering treatments in a peaceful and private environment, with services provided by experienced therapists and beauticians.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
      "/src/assets/images/wellness_riverside_spa_1795999573079.jpg"
    ]
  },
  {
    "rank": 109,
    "id": "top-110-tractor-provider",
    "name": "Tractor Provider",
    "categoryLabel": "Farmers Markets",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Shopping",
      "Farms & Gardens"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Large groups"
    ],
    "verificationNote": "Category & directory fit pending review (agricultural tractor supplier vs Farmers Markets); location to be verified",
    "shortDescription": "An agricultural equipment and tractor supply service helping farmers identify suitable tractors and equipment for their farming needs.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 110,
    "id": "top-111-suresigns",
    "name": "Suresigns",
    "categoryLabel": "Factory Outlets",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Large groups"
    ],
    "verificationNote": "Location & additional business details to be verified",
    "shortDescription": "A factory outlet listing. Additional business details are to be verified.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 111,
    "id": "top-112-zambia-messianic-jewish-fellowship",
    "name": "Zambia Messianic Jewish Fellowship",
    "categoryLabel": "Religious Sites",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Religious Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Families with children"
    ],
    "verificationNote": "Location & service schedule to be verified",
    "shortDescription": "A religious fellowship and place of worship listed in Zambia.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 112,
    "id": "top-113-naturetrek-run-and-tours",
    "name": "NatureTrek Run and Tours",
    "categoryLabel": "Jogging Paths & Tracks",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Outdoor Activities",
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Large groups",
      "Couples"
    ],
    "verificationNote": "Location & operating status to be verified",
    "shortDescription": "An outdoor recreation and nature-based activity listing.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 113,
    "id": "top-114-xtreme-entertainment",
    "name": "Xtreme Entertainment",
    "categoryLabel": "Game & Entertainment Centers",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nightlife",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Large groups",
      "Couples"
    ],
    "verificationNote": "Location, facilities & visitor activities to be verified",
    "shortDescription": "An entertainment destination offering recreational activities.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 114,
    "id": "top-115-david-livingstone-memorial-presbyterian-church",
    "name": "David Livingstone Memorial Presbyterian Church",
    "categoryLabel": "Churches & Cathedrals",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Religious Sites",
      "Historical Sites",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Families with children"
    ],
    "verificationNote": "Location & visiting details to be verified",
    "shortDescription": "A Presbyterian church and religious place of interest.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 115,
    "id": "top-116-qube-nightclub",
    "name": "Qube - Nightclub",
    "rating": 5,
    "reviewCount": 3,
    "categoryLabel": "Dance Clubs & Discos",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Nightlife"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Large groups",
      "Couples"
    ],
    "verificationNote": "Location, operating hours & venue details to be verified",
    "shortDescription": "A nightlife and entertainment venue offering a nightclub experience.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 116,
    "id": "top-117-green-finger",
    "name": "Green Finger",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Farms",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Farms & Gardens",
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Couples",
      "Solo travellers"
    ],
    "verificationNote": "Location & opening hours to be verified",
    "shortDescription": "A garden centre offering plants, pots, gifts, water features and garden products. The premises also include The Shack Cafe restaurant.",
    "imageUrl": "/src/assets/images/zambia_organic_farm_gardens_1796149134523.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_organic_farm_gardens_1796149134523.jpg"
    ]
  },
  {
    "rank": 117,
    "id": "top-118-livingstone-zambia",
    "name": "Livingstone-zambia",
    "categoryLabel": "Scenic Walking Areas",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Outdoor Activities",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children",
      "Budget-friendly"
    ],
    "location": "Livingstone",
    "shortDescription": "A scenic walking destination in Livingstone, offering visitors an opportunity to explore the surrounding area on foot.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/kazungula_ferry_bridge_1796146399164.jpg"
    ]
  },
  {
    "rank": 118,
    "id": "top-119-going-green-investment-zambia",
    "name": "Going Green Investment- Zambia",
    "rating": 5,
    "reviewCount": 2,
    "categoryLabel": "Gardens",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Farms & Gardens",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Location & business details to be verified",
    "shortDescription": "A garden-related attraction and green investment destination.",
    "imageUrl": "/src/assets/images/zambia_organic_farm_gardens_1796149134523.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_organic_farm_gardens_1796149134523.jpg"
    ]
  },
  {
    "rank": 119,
    "id": "top-120-batoka-sky-helicopters-and-microlights",
    "name": "Batoka Sky Helicopters And Microlights",
    "rating": 4.6,
    "reviewCount": 622,
    "categoryLabel": "Adrenaline & Extreme Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Victoria Falls / Mosi-oa-Tunya National Park",
    "shortDescription": "An aerial adventure operator offering helicopter and microlight flights over Victoria Falls and Mosi-oa-Tunya National Park. Advertised flight options include 15-minute and 22-minute experiences.",
    "imageUrl": "/src/assets/images/batoka_sky_helicopter_falls_1796149132621.jpg",
    "galleryImages": [
      "/src/assets/images/batoka_sky_helicopter_falls_1796149132621.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg"
    ]
  },
  {
    "rank": 120,
    "id": "top-121-african-safari-experience",
    "name": "African Safari Experience",
    "rating": 4.9,
    "reviewCount": 574,
    "categoryLabel": "Walking Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities",
      "Nature & Parks"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children",
      "Large groups"
    ],
    "verificationNote": "Zambia base location & tour schedule to be verified",
    "shortDescription": "A safari and tour operator based in the UK and Zambia, offering guided game drives, walking safaris and wildlife experiences across Sub-Saharan Africa.",
    "imageUrl": "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 121,
    "id": "top-122-maano-adventures-and-tours",
    "name": "Maano Adventures And Tours",
    "rating": 4.9,
    "reviewCount": 674,
    "categoryLabel": "Adrenaline & Extreme Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups",
      "Families with children"
    ],
    "location": "Livingstone",
    "shortDescription": "A proudly Zambian-owned adventure and tour company based in Livingstone, offering adventure activities including river rafting and tubing, as well as guided experiences around Victoria Falls and beyond.",
    "imageUrl": "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg"
    ]
  },
  {
    "rank": 122,
    "id": "top-123-jack-n-jill",
    "name": "Jack N Jill",
    "categoryLabel": "Department Stores",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Budget-friendly"
    ],
    "verificationNote": "Location & business details to be verified",
    "shortDescription": "A department store listing. Additional business information is to be verified.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 123,
    "id": "top-124-healing-hands-massage-and-spa",
    "name": "Healing Hands Massage & Spa",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Spas",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Spas & Wellness"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "verificationNote": "Location & operating hours to be verified",
    "shortDescription": "A wellness and massage service offering professional massage treatments in a tranquil environment, focused on relaxation and rejuvenation.",
    "imageUrl": "/src/assets/images/lusaka_luxury_massage_spa_1796149330723.jpg",
    "galleryImages": [
      "/src/assets/images/lusaka_luxury_massage_spa_1796149330723.jpg",
      "/src/assets/images/wellness_riverside_spa_1795999573079.jpg"
    ]
  },
  {
    "rank": 124,
    "id": "top-125-safpar-rafting-company",
    "name": "Safpar Rafting Company",
    "rating": 4.9,
    "reviewCount": 1039,
    "categoryLabel": "Adrenaline & Extreme Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Zambezi River, Livingstone",
    "shortDescription": "An established white-water rafting operator on the Zambezi River, operating since 1988. The company highlights its experienced rafting team and internationally certified guides.",
    "imageUrl": "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 125,
    "id": "top-126-zambian-horseback-safaris",
    "name": "Zambian Horseback Safaris",
    "rating": 5,
    "reviewCount": 18,
    "categoryLabel": "Horseback Riding Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Simalaha Wildlife Conservancy, Zambia",
    "shortDescription": "A small, family-owned safari operator offering privately guided horseback safaris in Zambia's wilderness, including experiences in the Simalaha Wildlife Conservancy.",
    "imageUrl": "/src/assets/images/zambia_horseback_safari_1796149329950.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_horseback_safari_1796149329950.jpg",
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg"
    ]
  },
  {
    "rank": 126,
    "id": "top-127-lusaka-salsa",
    "name": "Lusaka Salsa",
    "rating": 5,
    "reviewCount": 4,
    "categoryLabel": "Dance Clubs & Discos",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Nightlife"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Lusaka",
    "shortDescription": "A dance and social experience in Lusaka featuring salsa, kizomba, bachata, Afro dance, Kopala dance and traditional Zambian dance styles.",
    "imageUrl": "/src/assets/images/lusaka_salsa_dance_night_1796149331732.jpg",
    "galleryImages": [
      "/src/assets/images/lusaka_salsa_dance_night_1796149331732.jpg",
      "/src/assets/images/lusaka_wine_gin_bar_1796149330539.jpg"
    ]
  },
  {
    "rank": 127,
    "id": "top-128-standwell-safari",
    "name": "Standwell Safari",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Large groups",
      "Solo travellers"
    ],
    "verificationNote": "Location, tour itinerary & service details to be verified",
    "shortDescription": "A safari operator listing. Additional tour and service details are to be verified.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 128,
    "id": "top-129-tribal-textiles",
    "name": "Tribal Textiles",
    "rating": 4.4,
    "reviewCount": 103,
    "categoryLabel": "Lessons & Workshops",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Art Galleries",
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "South Luangwa",
    "shortDescription": "A South Luangwa-based creative enterprise producing distinctive hand-painted textiles and supporting local artisans through traditional craftsmanship and sustainable community impact.",
    "imageUrl": "/src/assets/images/tribal_textiles_workshop_1796149330200.jpg",
    "galleryImages": [
      "/src/assets/images/tribal_textiles_workshop_1796149330200.jpg",
      "/src/assets/images/chitenge_fabrics_shop_zambia_1796146399659.jpg",
      "/src/assets/images/zambian_art_gallery_1796089528050.jpg"
    ]
  },
  {
    "rank": 129,
    "id": "top-131-mosaic-moroccan",
    "name": "Mosaic Moroccan",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Hammams & Turkish Baths",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Spas & Wellness"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "verificationNote": "Location & operating hours to be verified",
    "shortDescription": "A Moroccan-inspired spa and wellness destination offering hammam, Turkish and Moroccan bath experiences, relaxation treatments and refreshments.",
    "imageUrl": "/src/assets/images/wellness_riverside_spa_1795999573079.jpg",
    "galleryImages": [
      "/src/assets/images/wellness_riverside_spa_1795999573079.jpg"
    ]
  },
  {
    "rank": 130,
    "id": "top-132-tatis-mobile-massage-service",
    "name": "Tati's Mobile Massage Service",
    "categoryLabel": "Spas",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Spas & Wellness"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "location": "Lusaka",
    "verificationNote": "Booking & service availability to be verified",
    "shortDescription": "A mobile massage service in Lusaka offering professional massage treatments for visitors seeking relaxation during their stay in Zambia.",
    "imageUrl": "/src/assets/images/wellness_riverside_spa_1795999573079.jpg",
    "galleryImages": [
      "/src/assets/images/wellness_riverside_spa_1795999573079.jpg",
      "/src/assets/images/lusaka_luxury_massage_spa_1796149330723.jpg"
    ]
  },
  {
    "rank": 131,
    "id": "top-133-utushe-massage-bar",
    "name": "Utushe Massage Bar",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Spas",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Spas & Wellness"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "location": "Ibex, Lusaka",
    "shortDescription": "A luxury wellness destination in Lusaka, located in the Ibex area, offering massage and relaxation experiences.",
    "imageUrl": "/src/assets/images/lusaka_luxury_massage_spa_1796149330723.jpg",
    "galleryImages": [
      "/src/assets/images/lusaka_luxury_massage_spa_1796149330723.jpg",
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ]
  },
  {
    "rank": 132,
    "id": "top-134-shodol-spa",
    "name": "Shodol Spa",
    "rating": 4.2,
    "reviewCount": 5,
    "categoryLabel": "Spas",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Spas & Wellness"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "verificationNote": "Location & operating hours to be verified",
    "shortDescription": "A beauty and wellness lounge established in 2022, offering a range of spa and beauty treatments.",
    "imageUrl": "/src/assets/images/wellness_riverside_spa_1795999573079.jpg",
    "galleryImages": [
      "/src/assets/images/wellness_riverside_spa_1795999573079.jpg"
    ]
  },
  {
    "rank": 133,
    "id": "top-135-luciano-tours-and-travel",
    "name": "Luciano Tours & Travel",
    "rating": 4.9,
    "reviewCount": 16,
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "verificationNote": "Office location & transfer schedule to be verified",
    "shortDescription": "A tour and travel operator offering safari experiences and transport services across destinations including South Luangwa, Lower Zambezi, Mosi-oa-Tunya and Luambe National Parks.",
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 134,
    "id": "top-136-jewel-of-africa",
    "name": "Jewel of Africa",
    "rating": 5,
    "reviewCount": 2,
    "categoryLabel": "Specialty & Gift Shops",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Shopping",
      "Art Galleries"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "verificationNote": "Showroom location & opening hours to be verified",
    "shortDescription": "A jewellery destination where visitors can discover Zambian gemstones and learn about the production of bespoke, handmade jewellery.",
    "imageUrl": "/src/assets/images/zamrock_gemstones_crafts_1796090966848.jpg",
    "galleryImages": [
      "/src/assets/images/zamrock_gemstones_crafts_1796090966848.jpg",
      "/src/assets/images/zambian_art_gallery_1796089528050.jpg"
    ]
  },
  {
    "rank": 135,
    "id": "top-138-mulberry-mongoose",
    "name": "Mulberry Mongoose",
    "rating": 4.7,
    "reviewCount": 29,
    "categoryLabel": "Specialty & Gift Shops",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Shopping",
      "Art Galleries"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "location": "South Luangwa",
    "shortDescription": "A South Luangwa-based artisan brand creating handcrafted jewellery and accessories inspired by the African bush, with a conservation focus. Its notable designs incorporate recycled snare wire.",
    "imageUrl": "/src/assets/images/zamrock_gemstones_crafts_1796090966848.jpg",
    "galleryImages": [
      "/src/assets/images/zamrock_gemstones_crafts_1796090966848.jpg",
      "/src/assets/images/tribal_textiles_workshop_1796149330200.jpg"
    ]
  },
  {
    "rank": 136,
    "id": "top-139-wild-dogs-nature-safaris-zambia",
    "name": "Wild Dogs Nature Safaris - Zambia",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "verificationNote": "Base location & operating details to be verified",
    "shortDescription": "A safari operator offering guided wilderness and wildlife trips across Zambia, Malawi, Zimbabwe and the Kavango-Zambezi (KA-ZA) region, led by experienced guides with a focus on wildlife and protected natural areas.",
    "imageUrl": "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg"
    ]
  },
  {
    "rank": 137,
    "id": "top-140-shardonnay-wine-and-gin-bar",
    "name": "Shardonnay Wine & Gin Bar",
    "rating": 5,
    "reviewCount": 5,
    "categoryLabel": "Wine Bars",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Nightlife"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Large groups"
    ],
    "verificationNote": "Location & operating hours to be verified",
    "shortDescription": "A wine and gin bar in Zambia offering a curated selection of wines and gin in a hospitality setting.",
    "imageUrl": "/src/assets/images/lusaka_wine_gin_bar_1796149330539.jpg",
    "galleryImages": [
      "/src/assets/images/lusaka_wine_gin_bar_1796149330539.jpg",
      "/src/assets/images/dining_lusaka_terrace_1795960069457.jpg"
    ]
  },
  {
    "rank": 138,
    "id": "top-141-relux-zambia-chinese-medical-massage-parlor",
    "name": "ReLux Zambia Chinese Medical Massage Parlor",
    "categoryLabel": "Spas",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Spas & Wellness"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Couples"
    ],
    "verificationNote": "Location & operating hours to be verified",
    "shortDescription": "A wellness service offering traditional Chinese massage and therapy treatments delivered by trained staff.",
    "imageUrl": "/src/assets/images/lusaka_luxury_massage_spa_1796149330723.jpg",
    "galleryImages": [
      "/src/assets/images/lusaka_luxury_massage_spa_1796149330723.jpg"
    ]
  },
  {
    "rank": 139,
    "id": "top-142-mukuni-big-5-safaris-limited",
    "name": "Mukuni Big 5 Safaris Limited",
    "rating": 4.5,
    "reviewCount": 389,
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Large groups",
      "Couples",
      "Solo travellers"
    ],
    "location": "Livingstone (near Victoria Falls)",
    "shortDescription": "A Livingstone-based safari and transport operator located near Victoria Falls, offering visitor services and experiences with views of the Zambezi River and historic Livingstone.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 140,
    "id": "top-143-heavenly-senses-beauty-spa",
    "name": "Heavenly Senses Beauty Spa",
    "categoryLabel": "Spas",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Spas & Wellness"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "verificationNote": "Location, treatment details (including deep tissue massage) & operating status to be verified",
    "shortDescription": "A beauty and wellness spa listing in Zambia. Supplied records include a reference to deep tissue massage (service confirmation pending).",
    "imageUrl": "/src/assets/images/wellness_riverside_spa_1795999573079.jpg",
    "galleryImages": [
      "/src/assets/images/wellness_riverside_spa_1795999573079.jpg"
    ]
  },
  {
    "rank": 141,
    "id": "top-144-ayoba-adventures",
    "name": "Ayoba Adventures",
    "rating": 5,
    "reviewCount": 118,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities",
      "Nature & Parks"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls / Mosi-oa-Tunya National Park",
    "shortDescription": "A tour operator offering guided Victoria Falls tours, game drives and walking safaris, including rhino-tracking experiences in Mosi-oa-Tunya National Park.",
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 142,
    "id": "top-145-the-old-crow-lusaka-zambia",
    "name": "The Old Crow, Lusaka, Zambia",
    "rating": 3.5,
    "reviewCount": 2,
    "categoryLabel": "Bars & Clubs",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Nightlife"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Large groups",
      "Couples"
    ],
    "location": "Lusaka",
    "shortDescription": "A bar and nightlife destination in Lusaka.",
    "imageUrl": "/src/assets/images/lusaka_wine_gin_bar_1796149330539.jpg",
    "galleryImages": [
      "/src/assets/images/lusaka_wine_gin_bar_1796149330539.jpg"
    ]
  },
  {
    "rank": 143,
    "id": "top-146-fresh-view-cinema",
    "name": "Fresh View Cinema",
    "categoryLabel": "Movie Theaters",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Nightlife"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Couples",
      "Large groups"
    ],
    "verificationNote": "Location & venue details to be verified",
    "shortDescription": "A cinema and movie entertainment listing. Additional venue details are to be verified.",
    "imageUrl": "/src/assets/images/fresh_view_cinema_lusaka_1796149331555.jpg",
    "galleryImages": [
      "/src/assets/images/fresh_view_cinema_lusaka_1796149331555.jpg"
    ]
  },
  {
    "rank": 144,
    "id": "top-147-hsm-adventures-rafting-tours-and-safaris",
    "name": "HSM Adventures Rafting Tours And Safaris",
    "rating": 4.8,
    "reviewCount": 146,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Livingstone",
    "shortDescription": "A Livingstone-based adventure and safari operator offering white-water rafting on the Zambezi River and safari experiences across Zambia, Zimbabwe and surrounding destinations.",
    "imageUrl": "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg"
    ]
  },
  {
    "rank": 145,
    "id": "top-148-manj-arts-trade",
    "name": "Manj Arts Trade",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Specialty & Gift Shops",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Shopping",
      "Art Galleries"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Budget-friendly"
    ],
    "verificationNote": "Location, product & visitor details to be verified",
    "shortDescription": "An arts, crafts and gift shop listing. Additional product and visitor information is to be verified.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
      "/src/assets/images/tribal_textiles_workshop_1796149330200.jpg"
    ]
  },
  {
    "rank": 146,
    "id": "top-149-victoria-falls-horse-safaris",
    "name": "Victoria Falls Horse Safaris",
    "rating": 3.4,
    "reviewCount": 10,
    "categoryLabel": "Horseback Riding Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "A Livingstone-based operator offering carriage rides and horseback trails through natural landscapes, with opportunities to experience the surrounding wildlife.",
    "imageUrl": "/src/assets/images/zambia_horseback_safari_1796149329950.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_horseback_safari_1796149329950.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 147,
    "id": "top-150-dewclaw-eco-tours-and-safaris",
    "name": "Dewclaw Eco Tours and Safaris",
    "rating": 4.9,
    "reviewCount": 323,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities",
      "Nature & Parks"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "An eco-social safari and tour operator based in Livingstone, offering Victoria Falls experiences, customized wildlife safaris and national park journeys across Zambia and Southern Africa.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ],
    "verificationNote": "Consolidated regional safari, multi-day, cultural & adventure variants; confirm full category scope"
  },
  {
    "rank": 148,
    "id": "top-151-katies-zambia",
    "name": "Katies Zambia (Katies International)",
    "categoryLabel": "Specialty & Gift Shops",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "verificationNote": "Location & visiting hours to be verified",
    "shortDescription": "A Zambian design studio and boutique gift and home décor store offering wines, coffees, teas, edible treats, handcrafted bath and body products, and sustainable homewares including woven baskets, blankets, cushions, dressing gowns and natural-fibre products made by artisans on traditional floor looms.",
    "imageUrl": "/src/assets/images/boutique_gift_home_decor_1796158226099.jpg",
    "galleryImages": [
      "/src/assets/images/boutique_gift_home_decor_1796158226099.jpg",
      "/src/assets/images/zambia_floor_loom_weaving_1796159180355.jpg"
    ]
  },
  {
    "rank": 149,
    "id": "top-152-owens-taxi-and-tours",
    "name": "Owen's Taxi and Tours",
    "rating": 4.9,
    "reviewCount": 240,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Livingstone / Victoria Falls region",
    "shortDescription": "A transport, tour and safari service offering affordable holiday activities, accommodation arrangements, tours, airport transfers and other travel experiences around Livingstone and the Victoria Falls region.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ],
    "verificationNote": "Check relationship with Owen's Tours and Safaris (retained separately due to distinct name & rating)"
  },
  {
    "rank": 150,
    "id": "top-153-namo-computers",
    "name": "Namo Computers",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Specialty & Gift Shops",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Large groups"
    ],
    "location": "Lusaka",
    "shortDescription": "A computer and ICT products retailer in Lusaka offering laptops, desktops, printers, consumables, networking equipment, security systems and office automation products.",
    "imageUrl": "/src/assets/images/ict_computer_showroom_lusaka_1796158226073.jpg",
    "galleryImages": [
      "/src/assets/images/ict_computer_showroom_lusaka_1796158226073.jpg",
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 151,
    "id": "top-154-kwisoko-game-ranch",
    "name": "Kwisoko Game Ranch",
    "rating": 1.9,
    "reviewCount": 10,
    "categoryLabel": "Gear Rentals",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Large groups",
      "Couples"
    ],
    "verificationNote": "Category verification pending (game ranch with wildlife & dining vs Gear Rentals); location & status to be verified",
    "shortDescription": "A game ranch with a variety of wildlife, including giraffes, eland, zebra, hartebeest, impala and Kafue lechwe. Visitor facilities advertised include an outdoor bar, restaurant, swimming pool and recreational activities.",
    "imageUrl": "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg",
    "galleryImages": [
      "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 152,
    "id": "top-155-mazhandu-family-bus-services",
    "name": "Mazhandu Family Bus Services",
    "rating": 4,
    "reviewCount": 1,
    "categoryLabel": "Bus Services",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Budget-friendly",
      "Solo travellers",
      "Families with children",
      "Large groups"
    ],
    "verificationNote": "Routes & current operating schedule to be verified",
    "shortDescription": "A passenger transport service connecting destinations in Zambia.",
    "imageUrl": "/src/assets/images/zambia_intercity_coach_bus_1796158226090.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_intercity_coach_bus_1796158226090.jpg"
    ]
  },
  {
    "rank": 153,
    "id": "top-156-yaawar-chitenge-house",
    "name": "Yaawar Chitenge HOUSE",
    "rating": 4,
    "reviewCount": 1,
    "categoryLabel": "Specialty & Gift Shops",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Budget-friendly",
      "Solo travellers",
      "Couples"
    ],
    "verificationNote": "Location & opening hours to be verified",
    "shortDescription": "A retail destination specialising in Chitenge fabrics, clothing and related products.",
    "imageUrl": "/src/assets/images/chitenge_fabrics_shop_zambia_1796146399659.jpg",
    "galleryImages": [
      "/src/assets/images/chitenge_fabrics_shop_zambia_1796146399659.jpg",
      "/src/assets/images/tribal_textiles_workshop_1796149330200.jpg"
    ]
  },
  {
    "rank": 154,
    "id": "top-157-ride-zambezi-private-trails",
    "name": "Ride Zambezi Private Trails",
    "rating": 4.5,
    "reviewCount": 6,
    "categoryLabel": "Horseback Riding Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Livingstone",
    "shortDescription": "A horseback riding experience based in Livingstone, offering guided rides from its historic stable yard along scenic riverside trails through indigenous bushland.",
    "imageUrl": "/src/assets/images/zambia_horseback_safari_1796149329950.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_horseback_safari_1796149329950.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 155,
    "id": "top-158-cigar-lounge",
    "name": "Cigar Lounge",
    "categoryLabel": "Cigar Bars",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Nightlife"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "verificationNote": "Location & operating hours to be verified",
    "shortDescription": "A cigar lounge listing. Additional venue and visitor information is to be verified.",
    "imageUrl": "/src/assets/images/cigar_bar_lounge_interior_1796158226052.jpg",
    "galleryImages": [
      "/src/assets/images/cigar_bar_lounge_interior_1796158226052.jpg"
    ]
  },
  {
    "rank": 156,
    "id": "top-159-nsanshi-art",
    "name": "Nsanshi Art",
    "rating": 5,
    "reviewCount": 2,
    "categoryLabel": "Specialty & Gift Shops",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Shopping",
      "Art Galleries"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "location": "Solwezi",
    "shortDescription": "An art workshop and gift shop in Solwezi showcasing locally crafted copper jewellery. The initiative supports women's jewellery-making skills and economic empowerment, with proceeds also supporting efforts against gender-based violence.",
    "imageUrl": "/src/assets/images/zamrock_gemstones_crafts_1796090966848.jpg",
    "galleryImages": [
      "/src/assets/images/zamrock_gemstones_crafts_1796090966848.jpg",
      "/src/assets/images/tribal_textiles_workshop_1796149330200.jpg"
    ]
  },
  {
    "rank": 157,
    "id": "top-160-cherish-travel-and-tours",
    "name": "Cherish Travel and Tours",
    "rating": 4.8,
    "reviewCount": 240,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "verificationNote": "Head office location & tour schedule to be verified",
    "shortDescription": "A travel and tour operator offering trip planning, accommodation arrangements, transport, safari experiences and customised excursions across Zambia and neighbouring destinations.",
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg"
    ]
  },
  {
    "rank": 158,
    "id": "top-161-african-queen-river-cruise",
    "name": "African Queen River Cruise",
    "rating": 4.3,
    "reviewCount": 221,
    "categoryLabel": "Boat Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups"
    ],
    "location": "Royal Landing, Zambezi River (Livingstone)",
    "shortDescription": "A sunset cruise on the Zambezi River aboard the African Queen or African Princess boats, departing from Royal Landing and offering scenic river views, refreshments and wildlife viewing opportunities.",
    "imageUrl": "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
    "galleryImages": [
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 159,
    "id": "top-162-thricoma-airport-transfers-shuttle-service",
    "name": "Thricoma Airport Transfers / Shuttle Service",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Couples",
      "Families with children",
      "Large groups"
    ],
    "location": "Lusaka",
    "verificationNote": "Booking & service availability to be verified",
    "shortDescription": "A Lusaka-based transport provider offering comfortable airport transfers, shuttle transportation and city transport services, with operator Mautho sharing local knowledge and travel assistance for visitors.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 160,
    "id": "top-163-the-wild-life-africa",
    "name": "The Wild Life Africa",
    "rating": 5,
    "reviewCount": 71,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "verificationNote": "Operating base & itinerary options to be verified",
    "shortDescription": "A safari operator offering professionally guided 4x4 tours and self-drive itineraries designed to provide immersive wildlife and nature experiences across Zambia.",
    "imageUrl": "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 161,
    "id": "top-164-kozo-hair-and-day-spa-kitwe",
    "name": "Kozo Hair and Day Spa Kitwe",
    "categoryLabel": "Spas",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Spas & Wellness"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "location": "Kitwe",
    "verificationNote": "Opening hours & relationship to unlocated Kozo Hair and Day Spa listing to be verified",
    "shortDescription": "A salon and day spa in Kitwe offering beauty and wellness services, including manicures, pedicures and massage treatments.",
    "imageUrl": "/src/assets/images/day_spa_salon_manicure_1796158227958.jpg",
    "galleryImages": [
      "/src/assets/images/day_spa_salon_manicure_1796158227958.jpg",
      "/src/assets/images/lusaka_luxury_massage_spa_1796149330723.jpg"
    ]
  },
  {
    "rank": 162,
    "id": "top-165-jagoda",
    "name": "Jagoda",
    "categoryLabel": "Specialty & Gift Shops",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Shopping",
      "Art Galleries"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "verificationNote": "Showroom location & opening hours to be verified",
    "shortDescription": "A jewellery retailer offering bespoke-cut Zambian emeralds and other African gemstones, including tanzanite, aquamarine, tourmaline, garnet, amethyst and citrine.",
    "imageUrl": "/src/assets/images/zamrock_gemstones_crafts_1796090966848.jpg",
    "galleryImages": [
      "/src/assets/images/zamrock_gemstones_crafts_1796090966848.jpg"
    ]
  },
  {
    "rank": 163,
    "id": "top-166-nekacheya-travel-and-tours",
    "name": "Nekacheya Travel And Tours",
    "rating": 4.9,
    "reviewCount": 154,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "verificationNote": "Office location & tour details to be verified",
    "shortDescription": "A Zambian tour operator with over 15 years of experience planning and organising trips and safaris across the country, including Victoria Falls and other major destinations.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 164,
    "id": "top-167-club-leelove",
    "name": "Club Leelove",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Dance Clubs & Discos",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Nightlife"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Large groups",
      "Couples"
    ],
    "verificationNote": "Location & operating hours to be verified",
    "shortDescription": "A nightlife and dance entertainment venue.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 165,
    "id": "top-169-lady-livingstone-sunset-cruise",
    "name": "Lady Livingstone Sunset Cruise",
    "rating": 4.4,
    "reviewCount": 131,
    "categoryLabel": "Boat Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups"
    ],
    "location": "Zambezi River, Livingstone",
    "shortDescription": "A sunset cruise on the Zambezi River aboard the Lady Livingstone, offering scenic views and opportunities to observe wildlife along the river, including elephants visiting nearby islands.",
    "imageUrl": "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
    "galleryImages": [
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 166,
    "id": "top-170-the-dance-cafe-zambia",
    "name": "The DANCE CAFÉ Zambia",
    "categoryLabel": "Dance Clubs & Discos",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Nightlife"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "verificationNote": "Location & class schedule to be verified",
    "shortDescription": "A dance studio specialising in Latin dance lessons, including salsa, kizomba, bachata and merengue. The venue also hosts dance parties, socials and themed dance nights.",
    "imageUrl": "/src/assets/images/lusaka_salsa_dance_night_1796149331732.jpg",
    "galleryImages": [
      "/src/assets/images/lusaka_salsa_dance_night_1796149331732.jpg"
    ]
  },
  {
    "rank": 167,
    "id": "top-171-big-open-craft-market",
    "name": "Big Open Craft Market",
    "rating": 2.5,
    "reviewCount": 2,
    "categoryLabel": "Specialty & Gift Shops",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Shopping",
      "Art Galleries"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Budget-friendly",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Beside Shearwater Explorers Village, Livingstone",
    "shortDescription": "An outdoor craft market beside Shearwater Explorers Village in Livingstone, where visitors can browse locally made sculptures, crafts, souvenirs and other handmade products.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
      "/src/assets/images/boutique_gift_home_decor_1796158226099.jpg"
    ]
  },
  {
    "rank": 168,
    "id": "top-172-action-bike-tours-and-safaris",
    "name": "Action Bike Tours And Safaris",
    "rating": 5,
    "reviewCount": 111,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children",
      "Large groups"
    ],
    "location": "Livingstone",
    "shortDescription": "A Livingstone-based tour operator offering customised bicycle tours to cultural and natural attractions, allowing visitors to explore the surrounding area by bike.",
    "imageUrl": "/src/assets/images/livingstone_bicycle_safari_tour_1796158229444.jpg",
    "galleryImages": [
      "/src/assets/images/livingstone_bicycle_safari_tour_1796158229444.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 169,
    "id": "top-173-bush-wilderness-safaris",
    "name": "BUSH WILDERNESS SAFARIS",
    "rating": 4.9,
    "reviewCount": 137,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Livingstone",
    "shortDescription": "A Livingstone-based tour operator offering private tours and safari packages across Southern Africa, including Victoria Falls experiences (Zambian and Zimbabwean sides) and Chobe day trips.",
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 170,
    "id": "top-174-il-mercato",
    "name": "Il Mercato",
    "categoryLabel": "Specialty & Gift Shops",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Shopping",
      "Farms & Gardens"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Couples",
      "Budget-friendly"
    ],
    "verificationNote": "Location & market schedule to be verified",
    "shortDescription": "A food and craft retailer focused on fresh, locally grown Zambian food and creative craft products, featuring prepared meals, herbs, spices, oils, bath and body products, biltong, dairy products and artisan crafts.",
    "imageUrl": "/src/assets/images/zambia_organic_farm_gardens_1796149134523.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_organic_farm_gardens_1796149134523.jpg",
      "/src/assets/images/boutique_gift_home_decor_1796158226099.jpg"
    ]
  },
  {
    "rank": 171,
    "id": "top-175-leila-sanctuary-spa",
    "name": "Leila Sanctuary Spa",
    "categoryLabel": "Spas",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Spas & Wellness"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "verificationNote": "Location, treatments & operating status to be verified",
    "shortDescription": "A spa and wellness destination. Additional treatment and visitor information is to be verified.",
    "imageUrl": "/src/assets/images/lusaka_luxury_massage_spa_1796149330723.jpg",
    "galleryImages": [
      "/src/assets/images/lusaka_luxury_massage_spa_1796149330723.jpg"
    ]
  },
  {
    "rank": 172,
    "id": "top-176-kozo-hair-and-day-spa",
    "name": "Kozo Hair and Day Spa",
    "rating": 1,
    "reviewCount": 1,
    "categoryLabel": "Spas",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Spas & Wellness"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "verificationNote": "Verify whether separate branch from Kozo Hair and Day Spa Kitwe",
    "shortDescription": "A salon and day spa offering hair, beauty and wellness services. Verify whether this is a separate branch from Kozo Hair and Day Spa Kitwe.",
    "imageUrl": "/src/assets/images/day_spa_salon_manicure_1796158227958.jpg",
    "galleryImages": [
      "/src/assets/images/day_spa_salon_manicure_1796158227958.jpg"
    ]
  },
  {
    "rank": 173,
    "id": "top-177-chundukwa-horse-trails",
    "name": "Chundukwa Horse Trails",
    "rating": 5,
    "reviewCount": 2,
    "categoryLabel": "Horseback Riding Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "A horseback riding experience in Livingstone, offering guided trails from its stable yard through indigenous bushland and scenic riverside landscapes.",
    "imageUrl": "/src/assets/images/zambia_horseback_safari_1796149329950.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_horseback_safari_1796149329950.jpg",
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ]
  },
  {
    "rank": 174,
    "id": "top-178-kundji-natural-spa",
    "name": "Kundji Natural Spa",
    "categoryLabel": "Spas",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Spas & Wellness"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "verificationNote": "Location & service details to be verified",
    "shortDescription": "A natural wellness and spa listing. Additional service details are to be verified.",
    "imageUrl": "/src/assets/images/wellness_riverside_spa_1795999573079.jpg",
    "galleryImages": [
      "/src/assets/images/wellness_riverside_spa_1795999573079.jpg"
    ]
  },
  {
    "rank": 175,
    "id": "top-179-amani-spa-and-wellness-livingstone",
    "name": "Amani Spa & Wellness Livingstone",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Spas",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Spas & Wellness"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "A wellness and spa destination in Livingstone offering relaxation and beauty services.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
      "/src/assets/images/wellness_riverside_spa_1795999573079.jpg"
    ]
  },
  {
    "rank": 176,
    "id": "top-180-reliable-copperbelt-taxi",
    "name": "Reliable Copperbelt Taxi",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Couples",
      "Families with children"
    ],
    "location": "Copperbelt region",
    "shortDescription": "A taxi and passenger transport service serving the Copperbelt region.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
      "/src/assets/images/zambia_intercity_coach_bus_1796158226090.jpg"
    ]
  },
  {
    "rank": 177,
    "id": "top-182-eden-found",
    "name": "Eden Found",
    "categoryLabel": "Specialty & Gift Shops",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Tanderra Farm, Lusaka–Livingstone Road, Mazabuka",
    "verificationNote": "Additional visitor & business details to be verified",
    "shortDescription": "A destination associated with handcrafted Zambian gifts and homewares. Additional visitor and business details should be verified before publication.",
    "imageUrl": "/src/assets/images/boutique_gift_home_decor_1796158226099.jpg",
    "galleryImages": [
      "/src/assets/images/boutique_gift_home_decor_1796158226099.jpg",
      "/src/assets/images/zambia_floor_loom_weaving_1796159180355.jpg"
    ]
  },
  {
    "rank": 178,
    "id": "top-183-afrizim-rhino-walk-mosi-oa-tunya",
    "name": "Afrizim Rhino Walk - Mosi Oa Tunya Park",
    "rating": 4.7,
    "reviewCount": 319,
    "categoryLabel": "Nature & Wildlife Tours",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Mosi-oa-Tunya National Park",
    "shortDescription": "A guided wildlife experience in Mosi-oa-Tunya National Park, offering visitors the opportunity to observe white rhinos in their natural environment.",
    "imageUrl": "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
    "galleryImages": [
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 179,
    "id": "top-184-europcar-zambia-by-voyagers",
    "name": "Europcar Zambia By Voyagers",
    "rating": 3.7,
    "reviewCount": 3,
    "categoryLabel": "Gear Rentals",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers",
      "Large groups"
    ],
    "verificationNote": "Depot locations & rental desk hours to be verified",
    "shortDescription": "A vehicle rental service offering cars and 4x4 vehicles for visitors exploring Zambia. Customer feedback highlights vehicle condition, collection and return arrangements.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 180,
    "id": "top-185-sukulu-reserve",
    "name": "Sukulu Reserve",
    "rating": 5,
    "reviewCount": 61,
    "categoryLabel": "Helicopter Tours",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Category verification pending (white rhino wildlife reserve vs Helicopter Tours); location to be verified",
    "shortDescription": "A wildlife conservation reserve developed over the past decade, with a focus on white rhino conservation and ecotourism. Experiences advertised include rhino encounters and game drives.",
    "imageUrl": "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
    "galleryImages": [
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg"
    ]
  },
  {
    "rank": 181,
    "id": "top-187-zambezi-medical-assistance",
    "name": "Zambezi Medical Assistance",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Families with children",
      "Large groups"
    ],
    "verificationNote": "Category & directory fit pending review (medical clinic, 24-hour ambulance & first-aid training centre vs Taxis & Shuttles); location & coverage to be verified",
    "shortDescription": "A healthcare provider operating a primary healthcare clinic, 24-hour ambulance emergency response service and first-aid training centre. Clearly distinguish its medical and emergency services from ordinary tourist transport services.",
    "imageUrl": "/src/assets/images/zambia_medical_emergency_ambulance_1796159181638.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_medical_emergency_ambulance_1796159181638.jpg"
    ]
  },
  {
    "rank": 182,
    "id": "top-188-sable-tours",
    "name": "Sable Tours",
    "rating": 5,
    "reviewCount": 4,
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Zambia-specific service details & operating locations to be verified",
    "shortDescription": "A transport and tour service listing. Additional Zambia-specific service details and operating locations should be verified before publication.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 183,
    "id": "top-189-mavumina-safaris",
    "name": "Mavumina Safaris",
    "rating": 4.9,
    "reviewCount": 144,
    "categoryLabel": "Bike Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Livingstone",
    "shortDescription": "A Livingstone-based tour operator offering customised tours and safaris in Zambia and neighbouring countries, including guided sightseeing and wildlife experiences.",
    "imageUrl": "/src/assets/images/livingstone_bicycle_safari_tour_1796158229444.jpg",
    "galleryImages": [
      "/src/assets/images/livingstone_bicycle_safari_tour_1796158229444.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 184,
    "id": "top-190-boris-p-safaris-and-tours",
    "name": "Boris P Safaris and Tours",
    "rating": 4.6,
    "reviewCount": 63,
    "categoryLabel": "Walking Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Livingstone",
    "shortDescription": "A Livingstone-based tour operator offering guided activities, tours and transfers in Zambia and neighbouring destinations, including safari and wildlife experiences.",
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 185,
    "id": "top-191-willch-travel-and-tours",
    "name": "Willch Travel And Tours",
    "rating": 4.8,
    "reviewCount": 45,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Livingstone / Victoria Falls region",
    "shortDescription": "A Livingstone-based tour and transport operator offering safaris, wildlife experiences and transfers around Mosi-oa-Tunya National Park and the Victoria Falls region.",
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg"
    ]
  },
  {
    "rank": 186,
    "id": "top-192-croc-bar-livingstone",
    "name": "Croc Bar Livingstone",
    "categoryLabel": "Bars & Clubs",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Nightlife"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Large groups",
      "Couples",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "verificationNote": "Opening hours & visitor information to be verified",
    "shortDescription": "A bar and nightlife venue in Livingstone. Additional visitor information should be verified.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 187,
    "id": "top-194-bundu-adventures",
    "name": "Bundu Adventures",
    "rating": 4.8,
    "reviewCount": 382,
    "categoryLabel": "River Rafting & Tubing",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Zambezi River / Victoria Falls",
    "shortDescription": "An adventure operator offering white-water rafting on the Zambezi River, with experiences designed around safety and enjoyment. Other advertised activities include swimming beneath Victoria Falls where conditions and access permit.",
    "imageUrl": "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
      "/src/assets/images/zambezi_kayak_rapids_adventure_1796159182188.jpg"
    ]
  },
  {
    "rank": 188,
    "id": "top-195-absolute-zambia-safaris",
    "name": "Absolute Zambia Safaris",
    "rating": 4.9,
    "reviewCount": 57,
    "categoryLabel": "Nature & Wildlife Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Office location & itinerary schedule to be verified",
    "shortDescription": "An independent safari planning company specialising in customised safari itineraries across Zambia and Southern Africa.",
    "imageUrl": "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg"
    ]
  },
  {
    "rank": 189,
    "id": "top-196-rent-and-ride-car-hire-and-tours",
    "name": "Rent & Ride Car Hire & Tours - Zambia's Best Car Rental Rates",
    "rating": 4.7,
    "reviewCount": 19,
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers",
      "Large groups"
    ],
    "verificationNote": "Depot location & pickup procedures to be verified",
    "shortDescription": "A vehicle rental and safari support service offering car hire, 4x4 vehicles and camping equipment. Additional services advertised include chauffeur-driven transport and 24-hour roadside assistance.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 190,
    "id": "top-197-shalom-bus-services",
    "name": "Shalom Bus Services",
    "rating": 1.4,
    "reviewCount": 14,
    "categoryLabel": "Bus Services",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Budget-friendly",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Lusaka–Livingstone route",
    "verificationNote": "Departure terminals & timetable to be verified",
    "shortDescription": "A passenger bus service operating routes in Zambia, including the Lusaka–Livingstone route.",
    "imageUrl": "/src/assets/images/zambia_intercity_coach_bus_1796158226090.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_intercity_coach_bus_1796158226090.jpg"
    ]
  },
  {
    "rank": 191,
    "id": "top-198-ster-kinekor",
    "name": "Ster-Kinekor",
    "categoryLabel": "Movie Theaters",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Nightlife"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Couples",
      "Large groups"
    ],
    "verificationNote": "Verify current Zambia location & operating status",
    "shortDescription": "A cinema and movie entertainment listing. Verify the current Zambia location and operating status before displaying visitor information.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 192,
    "id": "top-199-rhomtrip",
    "name": "RHOMTRIP",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers"
    ],
    "verificationNote": "Business identity & Zambia operations to be verified (source refers to Europe Shuttle)",
    "shortDescription": "A transport service listing. The supplied description refers to Europe Shuttle, so verify the correct business identity, Zambia operations and service area before publishing.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 193,
    "id": "top-200-team-five-gifts-and-crafts",
    "name": "Team Five Gifts And Crafts",
    "categoryLabel": "Specialty & Gift Shops",
    "headerCategories": [
      "Attractions",
      "Shopping & Markets",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Shopping",
      "Art Galleries"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Budget-friendly"
    ],
    "verificationNote": "Location & product details to be verified",
    "shortDescription": "A gift and craft shop listing offering locally made products and souvenirs. Additional product and location details are to be verified.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 194,
    "id": "top-201-river-horse-safaris",
    "name": "River Horse Safaris",
    "rating": 5,
    "reviewCount": 49,
    "categoryLabel": "Nature & Wildlife Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Nature & Parks",
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Lower Zambezi",
    "shortDescription": "A Lower Zambezi canoe safari operator offering multi-day wilderness journeys downstream through designated national parks, camping on remote islands and exploring the river environment.",
    "imageUrl": "/src/assets/images/lower_zambezi_canoe_safari_1796159180189.jpg",
    "galleryImages": [
      "/src/assets/images/lower_zambezi_canoe_safari_1796159180189.jpg",
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg"
    ]
  },
  {
    "rank": 195,
    "id": "top-202-divine-connection-events",
    "name": "Divine Connection Events",
    "categoryLabel": "Escape Games",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Large groups",
      "Families with children"
    ],
    "verificationNote": "Verify whether escape games are offered (company specialises in events) & Zambia location",
    "shortDescription": "An event planning company in Southern Africa specialising in corporate events and social occasions, including weddings, engagements and birthday celebrations. Verify whether escape games are actually offered before retaining that category.",
    "imageUrl": "/src/assets/images/events_conference_venue_1795999572576.jpg",
    "galleryImages": [
      "/src/assets/images/events_conference_venue_1795999572576.jpg"
    ]
  },
  {
    "rank": 196,
    "id": "top-203-river-runner-adventures",
    "name": "River Runner Adventures",
    "rating": 5,
    "reviewCount": 67,
    "categoryLabel": "Adrenaline & Extreme Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Zambezi River",
    "verificationNote": "Launch base & operating schedule to be verified",
    "shortDescription": "A locally owned adventure operator offering rafting and kayaking experiences on the Zambezi River, with local staff sharing their knowledge and experience of the river.",
    "imageUrl": "/src/assets/images/zambezi_kayak_rapids_adventure_1796159182188.jpg",
    "galleryImages": [
      "/src/assets/images/zambezi_kayak_rapids_adventure_1796159182188.jpg",
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg"
    ]
  },
  {
    "rank": 197,
    "id": "top-204-ride-yanga-travel-and-tours",
    "name": "Ride Yanga Travel and Tours",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Livingstone",
    "verificationNote": "Operating status & tour schedule to be verified",
    "shortDescription": "A Livingstone-based adventure and transport listing promoting activities such as rafting, bungee jumping, safaris and other Victoria Falls experiences.",
    "imageUrl": "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 198,
    "id": "top-205-arnolubi-safaris-and-tours",
    "name": "Arnolubi Safaris & Tours",
    "rating": 5,
    "reviewCount": 62,
    "categoryLabel": "Walking Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "A Livingstone-based tour operator offering packages that include rhino walks, birdwatching, game drives, Victoria Falls tours, village tours, city tours and Chobe day trips.",
    "imageUrl": "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
    "galleryImages": [
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 199,
    "id": "top-206-chris-travel-and-tours-ltd",
    "name": "Chris Travel and Tours Ltd",
    "rating": 4.9,
    "reviewCount": 146,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "A Zambian tour company based in Livingstone, organising holiday activities, car hire, transfers, accommodation and safari experiences.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 200,
    "id": "top-207-bushtracks-africa-day-tours",
    "name": "Bushtracks Africa Day Tours",
    "rating": 4.5,
    "reviewCount": 94,
    "categoryLabel": "Sightseeing Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Victoria Falls / Livingstone region",
    "shortDescription": "A tour operator offering day trips and sightseeing experiences in the Victoria Falls and Livingstone region.",
    "imageUrl": "/src/assets/images/royal_livingstone_express_1796089527659.jpg",
    "galleryImages": [
      "/src/assets/images/royal_livingstone_express_1796089527659.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 201,
    "id": "top-209-mama-tembo-tours-zambia",
    "name": "Mama Tembo Tours Zambia LTD T/A MTT Safaris",
    "rating": 4.9,
    "reviewCount": 46,
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Lusaka",
    "shortDescription": "A Lusaka-based safari operator offering customised safari itineraries across Zambia and neighbouring countries, with experience in East, West, Central and Southern Africa. The company also advertises boutique guesthouse accommodation.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg"
    ]
  },
  {
    "rank": 202,
    "id": "top-210-local-cowboy-cycle-tours",
    "name": "Local Cowboy Cycle Tours",
    "rating": 5,
    "reviewCount": 111,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": true,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children",
      "Large groups"
    ],
    "location": "Livingstone",
    "shortDescription": "A Livingstone-based bicycle tour operator offering guided cycling experiences along the Zambezi River and through nearby villages and markets, providing opportunities to interact with local communities.",
    "imageUrl": "/src/assets/images/livingstone_bicycle_safari_tour_1796158229444.jpg",
    "galleryImages": [
      "/src/assets/images/livingstone_bicycle_safari_tour_1796158229444.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 203,
    "id": "top-211-sophie-jani",
    "name": "Sophie Jani",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Cooking Classes",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Outdoor Activities",
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "verificationNote": "Independent cultural guide (Livingstone)",
    "shortDescription": "A Zambian cultural experience guide from the Tonga tribe, based in Livingstone, offering visitors opportunities to experience Zambian culture.",
    "imageUrl": "/src/assets/images/zambia_traditional_cooking_class_1796160413608.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_traditional_cooking_class_1796160413608.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 204,
    "id": "top-212-mophys-budget-safari",
    "name": "Mophy's Budget Safari",
    "rating": 4.6,
    "reviewCount": 43,
    "categoryLabel": "Eco Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Budget-friendly",
      "Solo travellers",
      "Large groups",
      "Couples"
    ],
    "shortDescription": "Tour operator offering trips across Zambia, Malawi and Botswana, including private tours, 4x4 car hire, buses and overland trucks.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 205,
    "id": "top-213-faircar",
    "name": "FairCar",
    "rating": 4.8,
    "reviewCount": 40,
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers",
      "Large groups"
    ],
    "shortDescription": "Zambian car hire and tours company providing vehicle rental, taxi services, airport transfers and other transport services.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 206,
    "id": "top-214-learn-how-to-cook-zambian-food",
    "name": "Learn How To Cook Zambian Food",
    "categoryLabel": "Cooking Classes",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "A cooking experience focused on learning how to prepare traditional Zambian food and exploring local cuisine.",
    "imageUrl": "/src/assets/images/zambia_traditional_cooking_class_1796160413608.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_traditional_cooking_class_1796160413608.jpg"
    ]
  },
  {
    "rank": 207,
    "id": "top-215-adnov-logistics",
    "name": "Adnov Logistics",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Lusaka",
    "shortDescription": "Lusaka-based transport provider offering chauffeur-driven vehicles and transport services to destinations across Zambia.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 208,
    "id": "top-216-livingstones-adventure",
    "name": "Livingstone’s Adventure",
    "rating": 4.1,
    "reviewCount": 113,
    "categoryLabel": "Sightseeing Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Victoria Falls / Livingstone",
    "shortDescription": "Adventure activities around Victoria Falls, including quad biking and other outdoor experiences.",
    "imageUrl": "/src/assets/images/livingstone_quad_bike_trail_1796160415137.jpg",
    "galleryImages": [
      "/src/assets/images/livingstone_quad_bike_trail_1796160415137.jpg",
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg"
    ]
  },
  {
    "rank": 209,
    "id": "top-217-livingstone-rhino-safaris",
    "name": "Livingstone Rhino Safaris",
    "rating": 4.8,
    "reviewCount": 20,
    "categoryLabel": "Nature & Wildlife Tours",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Mosi-oa-Tunya National Park, Livingstone",
    "shortDescription": "Guided walking safaris in Mosi-oa-Tunya National Park, offering opportunities to see white rhinos and other wildlife with experienced guides.",
    "imageUrl": "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
    "galleryImages": [
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg"
    ]
  },
  {
    "rank": 210,
    "id": "top-218-southern-wild-travel-and-tours",
    "name": "Southern Wild Travel and Tours",
    "rating": 4.9,
    "reviewCount": 43,
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based tour and transport operator providing transfers and activities around Victoria Falls and the surrounding region.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 211,
    "id": "top-219-hors-pistes-afrique-australe",
    "name": "Hors-Pistes Afrique Australe",
    "rating": 4.9,
    "reviewCount": 38,
    "categoryLabel": "Self-Guided Tours & Rentals",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "verificationNote": "Neutral placeholder · Specific services & Zambia-based operations to be verified",
    "shortDescription": "Tourism and travel experience provider in Southern Africa. Specific services and Zambia-based operations should be verified.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 212,
    "id": "top-220-united-air-charter",
    "name": "United Air Charter",
    "rating": 4.6,
    "reviewCount": 279,
    "categoryLabel": "Nature & Wildlife Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls / Mosi-oa-Tunya",
    "verificationNote": "Category verification pending (likely aviation / scenic flights rather than Nature & Wildlife Tours)",
    "shortDescription": "Offers scenic flights over Victoria Falls, providing aerial views of Mosi-oa-Tunya and the surrounding landscape. Verify the appropriate category, as the supplied category may not accurately describe its main service.",
    "imageUrl": "/src/assets/images/victoria_falls_scenic_aircraft_1796160415167.jpg",
    "galleryImages": [
      "/src/assets/images/victoria_falls_scenic_aircraft_1796160415167.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 213,
    "id": "top-221-zamsato-zambia-safaris-and-adventours",
    "name": "Zamsato - Zambia Safaris & Adventours",
    "rating": 5,
    "reviewCount": 30,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Owner-operated safari company based near Livingstone, offering personalised tours and safari experiences in Zambia.",
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg"
    ]
  },
  {
    "rank": 214,
    "id": "top-222-the-lion-king-of-victoria-falls",
    "name": "The Lion King of Victoria Falls",
    "rating": 4.6,
    "reviewCount": 20,
    "categoryLabel": "Boat Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups"
    ],
    "location": "Victoria Falls / Zambezi River",
    "verificationNote": "Cruise schedules & inclusions to be verified",
    "shortDescription": "Boat cruise experience around the Victoria Falls and Zambezi River area. Cruise schedules and inclusions should be verified separately.",
    "imageUrl": "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
    "galleryImages": [
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg"
    ]
  },
  {
    "rank": 215,
    "id": "top-223-clare-malata",
    "name": "Clare Malata",
    "rating": 4.6,
    "reviewCount": 51,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "verificationNote": "Independent tour guide & travel experience provider",
    "shortDescription": "Independent tour guide and travel experience provider offering visitors personalised experiences and opportunities to explore Zambia.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 216,
    "id": "top-224-tuba-safaris-tours",
    "name": "Tuba Safaris Tours",
    "rating": 5,
    "reviewCount": 22,
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Victoria Falls / Livingstone & Mukuni Village",
    "verificationNote": "Category verification pending (verify whether 4WD, ATV & Off-Road Tours represents full offerings)",
    "shortDescription": "Tour operator offering Victoria Falls guided tours, game drives, Mukuni Village cultural visits, water activities, Chobe trips and adventure activities.",
    "imageUrl": "/src/assets/images/livingstone_quad_bike_trail_1796160415137.jpg",
    "galleryImages": [
      "/src/assets/images/livingstone_quad_bike_trail_1796160415137.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 217,
    "id": "top-225-zambian-explorers",
    "name": "Zambian Explorers",
    "rating": 4.8,
    "reviewCount": 19,
    "categoryLabel": "River Rafting & Tubing",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "shortDescription": "Tour operator focused on nature and cultural experiences, working with eco-conscious tourism partners.",
    "imageUrl": "/src/assets/images/lower_zambezi_canoe_safari_1796159180189.jpg",
    "galleryImages": [
      "/src/assets/images/lower_zambezi_canoe_safari_1796159180189.jpg",
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg"
    ]
  },
  {
    "rank": 218,
    "id": "top-226-zambezi-rafting-day-tours",
    "name": "Zambezi Rafting Day Tours",
    "rating": 4.9,
    "reviewCount": 102,
    "categoryLabel": "River Rafting & Tubing",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Zambezi River / Livingstone",
    "shortDescription": "Offers white-water rafting day trips on the Zambezi River and can coordinate additional Livingstone adventures.",
    "imageUrl": "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
      "/src/assets/images/zambezi_kayak_rapids_adventure_1796159182188.jpg"
    ]
  },
  {
    "rank": 219,
    "id": "top-227-mannex-travel-and-tours",
    "name": "Mannex Travel and Tours",
    "rating": 5,
    "reviewCount": 21,
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "verificationNote": "Category verification pending (verify whether 4WD, ATV & Off-Road Tours represents full offerings)",
    "shortDescription": "Tour operator offering safari, adventure, cultural and sightseeing experiences in Zambia and the surrounding region.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 220,
    "id": "top-228-the-zambia-safari-company",
    "name": "The Zambia Safari Company",
    "rating": 5,
    "reviewCount": 15,
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "shortDescription": "Creates personalised Zambian safari experiences, including mobile camping and remote bush camp adventures.",
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg"
    ]
  },
  {
    "rank": 221,
    "id": "top-229-henric-tours-and-safaris",
    "name": "Henric Tours and Safaris",
    "rating": 4.7,
    "reviewCount": 43,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based tour operator offering accommodation bookings, transfers, game drives and other safari activities.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg"
    ]
  },
  {
    "rank": 222,
    "id": "top-230-tetrad-4x4-car-rentals-and-tour",
    "name": "Tetrad 4X4 Car Rentals and Tour",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers",
      "Large groups"
    ],
    "shortDescription": "Provides 4x4 vehicle hire, including Toyota Prado vehicles, for travel in Zambia and neighbouring countries, with driver or self-drive options.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 223,
    "id": "top-231-savannah-southern-safaris",
    "name": "Savannah Southern Safaris",
    "rating": 4.8,
    "reviewCount": 80,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls / Livingstone",
    "shortDescription": "Local tour operator offering walking safaris, birdwatching, town tours, community visits and Victoria Falls experiences.",
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 224,
    "id": "top-232-untamed-african-safaris",
    "name": "Untamed African Safaris",
    "rating": 5,
    "reviewCount": 24,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Lower Zambezi, Kafue, South Luangwa & Mosi-oa-Tunya",
    "shortDescription": "Private safari guiding in Lower Zambezi, Kafue, South Luangwa and Mosi-oa-Tunya national parks.",
    "imageUrl": "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg"
    ]
  },
  {
    "rank": 225,
    "id": "top-233-traverse-zambia-safaris-limited",
    "name": "Traverse Zambia Safaris Limited",
    "rating": 5,
    "reviewCount": 46,
    "categoryLabel": "River Rafting & Tubing",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Livingstone",
    "verificationNote": "Category verification pending (verify whether River Rafting & Tubing reflects scientific safari services)",
    "shortDescription": "Scientific safari and tour operator based in Livingstone, offering excursions in Zambia's national parks. Verify whether the supplied rafting category accurately reflects its services.",
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg"
    ]
  },
  {
    "rank": 226,
    "id": "top-234-wilderness-horizon-safaris",
    "name": "Wilderness Horizon Safaris",
    "rating": 5,
    "reviewCount": 23,
    "categoryLabel": "Hiking & Camping Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Outdoor Activities",
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "verificationNote": "Neutral placeholder · Specific activities & destinations to be verified",
    "shortDescription": "Safari and outdoor travel provider. Specific activities and destinations should be verified before adding further details.",
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg"
    ]
  },
  {
    "rank": 227,
    "id": "top-235-lyepa-travel-and-tours",
    "name": "Lyepa Travel and Tours",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Zambian tour operator offering travel experiences and guided holidays focused on exploring Zambia.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 228,
    "id": "top-236-lusaka-in-a-day-tours",
    "name": "Lusaka in a Day Tours",
    "rating": 5,
    "reviewCount": 27,
    "categoryLabel": "Day Trips",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Lusaka",
    "shortDescription": "Offers guided experiences designed to introduce visitors to Lusaka's culture, local life and attractions.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
      "/src/assets/images/new_soweto_market_lusaka_1796149131676.jpg"
    ]
  },
  {
    "rank": 229,
    "id": "top-237-yankee-travel-and-tours",
    "name": "Yankee Travel and Tours",
    "rating": 4.8,
    "reviewCount": 35,
    "categoryLabel": "City Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers",
      "Large groups"
    ],
    "shortDescription": "Tour operator offering safaris, visits to tourist attractions and cultural experiences in Zambia.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 230,
    "id": "top-238-zambia-shuttle",
    "name": "Zambia Shuttle",
    "rating": 1,
    "reviewCount": 2,
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers"
    ],
    "verificationNote": "Neutral placeholder · Routes, destinations & service scope to be verified",
    "shortDescription": "Transport and shuttle service. Routes, destinations and service scope are pending verification beyond the supplied listing information.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 231,
    "id": "top-239-taonga-safaris",
    "name": "Taonga Safaris",
    "rating": 4.3,
    "reviewCount": 27,
    "categoryLabel": "Nature & Wildlife Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based safari company offering wildlife viewing and safari experiences, with a stated operating history of more than ten years.",
    "imageUrl": "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg"
    ]
  },
  {
    "rank": 232,
    "id": "top-240-pumba-tours-and-safaris",
    "name": "Pumba Tours and Safaris",
    "rating": 5,
    "reviewCount": 8,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "South Luangwa, Lower Zambezi, Kafue, Kasanka & Liuwa Plains",
    "shortDescription": "Offers safari experiences in Zambia's national parks, including South Luangwa, Lower Zambezi, Kafue, Kasanka and Liuwa Plains, as well as tours in Malawi.",
    "imageUrl": "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg"
    ]
  },
  {
    "rank": 233,
    "id": "top-242-passionate-tours-and-travel",
    "name": "Passionate Tours and Travel",
    "rating": 5,
    "reviewCount": 14,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Boat Tours & Water Sports",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Victoria Falls / Zambezi River",
    "shortDescription": "Tour operator offering transfers, safaris, boat cruises, guided Victoria Falls tours, adventure activities, Zambezi River rafting and Chobe excursions.",
    "imageUrl": "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg"
    ]
  },
  {
    "rank": 234,
    "id": "top-243-victoria-falls-zambia-day-tours",
    "name": "Victoria Falls Zambia- Day Tours",
    "rating": 4.7,
    "reviewCount": 44,
    "categoryLabel": "Sightseeing Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Sights & Landmarks",
      "Boat Tours & Water Sports"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone / Victoria Falls",
    "verificationNote": "Identity verification pending (source description identifies Wild Side Tours)",
    "shortDescription": "Tour provider operating around Livingstone and Victoria Falls, offering day and multi-day excursions on the Zambezi River and other local activities. Verify the relationship with Wild Side Tours before publishing.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/lower_zambezi_canoe_safari_1796159180189.jpg"
    ]
  },
  {
    "rank": 235,
    "id": "top-244-saferide-taxis-and-tours",
    "name": "Saferide Taxis And Tours",
    "rating": 4.9,
    "reviewCount": 47,
    "categoryLabel": "Walking Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "verificationNote": "Category verification pending (verify whether Walking Tours is its primary category)",
    "shortDescription": "Livingstone-based tour and transfer operator offering game drives, transfers and walking safaris in Zambia and neighbouring countries. Verify whether Walking Tours is the correct primary category.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg"
    ]
  },
  {
    "rank": 236,
    "id": "top-245-revival-safaris-and-tours",
    "name": "Revival Safaris and Tours",
    "rating": 4.6,
    "reviewCount": 23,
    "categoryLabel": "Segway Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Category verification pending (verify whether Segway Tours reflects safari services)",
    "shortDescription": "Travel company specialising in leisure travel and safari experiences across Zambia, Zimbabwe, Botswana and Namibia. Verify whether Segway Tours accurately represents its activities.",
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg"
    ]
  },
  {
    "rank": 237,
    "id": "top-246-royal-african-experiences",
    "name": "Royal African Experiences",
    "rating": 5,
    "reviewCount": 49,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based travel and leisure company offering tour and safari packages across Eastern and Southern Africa.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
      "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg"
    ]
  },
  {
    "rank": 238,
    "id": "top-247-matmeja-transfers-and-tours",
    "name": "Matmeja Transfers and Tours",
    "rating": 4.8,
    "reviewCount": 42,
    "categoryLabel": "Bike Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Category verification pending (verify whether Bike Tours reflects river & wildlife activities)",
    "shortDescription": "Tourism and hospitality provider offering customised river and wildlife activities across Southern Africa, including national park experiences. Verify the supplied Bike Tours category.",
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
      "/src/assets/images/lower_zambezi_canoe_safari_1796159180189.jpg"
    ]
  },
  {
    "rank": 239,
    "id": "top-248-angle-zambia",
    "name": "Angle Zambia",
    "rating": 4.4,
    "reviewCount": 10,
    "categoryLabel": "Fishing Charters & Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Upper Zambezi River",
    "shortDescription": "Owner-operated tiger fishing safari provider on the Upper Zambezi River, with a stated history of approximately 20 years of operation.",
    "imageUrl": "/src/assets/images/upper_zambezi_tiger_fishing_1796160573406.jpg",
    "galleryImages": [
      "/src/assets/images/upper_zambezi_tiger_fishing_1796160573406.jpg"
    ]
  },
  {
    "rank": 240,
    "id": "top-249-sight-africa-travel-and-tours",
    "name": "Sight Africa Travel & Tours",
    "rating": 5,
    "reviewCount": 41,
    "categoryLabel": "Nature & Wildlife Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Sights & Landmarks",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone / Victoria Falls region",
    "shortDescription": "Tour and transport provider offering sightseeing, transfers and travel assistance around Livingstone and the Victoria Falls region.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 241,
    "id": "top-250-clamuso-travel-and-tours",
    "name": "Clamuso Travel and Tours",
    "rating": 5,
    "reviewCount": 12,
    "categoryLabel": "Walking Tours",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Mosi-oa-Tunya National Park",
    "shortDescription": "Local tour operator offering wildlife safaris in Mosi-oa-Tunya National Park and excursions to Chobe.",
    "imageUrl": "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
    "galleryImages": [
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
      "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg"
    ]
  },
  {
    "rank": 242,
    "id": "top-251-the-explorer-club",
    "name": "The Explorer Club",
    "rating": 4.7,
    "reviewCount": 294,
    "categoryLabel": "Nature & Wildlife Tours",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities",
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "verificationNote": "Identity verification pending (verify relationship with Zambezi Elephant Trails before publishing)",
    "shortDescription": "The supplied description refers to Zambezi Elephant Trails, an elephant-focused tourism experience near Livingstone offering visitors insight into elephants. Verify the relationship between The Explorer Club and Zambezi Elephant Trails before publishing.",
    "imageUrl": "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg",
    "galleryImages": [
      "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg"
    ]
  },
  {
    "rank": 243,
    "id": "top-252-sitali-s-travel-and-tours",
    "name": "Sitali S Travel and Tours",
    "rating": 4.9,
    "reviewCount": 9,
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Travel and tour provider offering transfers, safaris and cultural experiences in Zambia.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 244,
    "id": "top-253-vanaway-travel-and-tours",
    "name": "Vanaway Travel & Tours",
    "rating": 5,
    "reviewCount": 22,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Livingstone-based travel company offering safari and travel experiences across Africa, organizing holiday activities, transfers, tours and Victoria Falls excursions.",
    "imageUrl": "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg"
    ],
    "location": "Livingstone / Victoria Falls"
  },
  {
    "rank": 245,
    "id": "top-254-elegant-bon-vivant-adventures",
    "name": "Elegant Bon Vivant Adventures",
    "rating": 5,
    "reviewCount": 7,
    "categoryLabel": "City Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Livingstone",
    "verificationNote": "Further tour details to be verified",
    "shortDescription": "Tour provider offering organised travel experiences, including guided tours in and around Livingstone. Further details should be verified.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 246,
    "id": "top-255-wild-horizons-tour-company-day-tours",
    "name": "Wild Horizons Tour Company - Day Tours",
    "rating": 4.4,
    "reviewCount": 35,
    "categoryLabel": "City Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Victoria Falls region",
    "shortDescription": "Tour operator offering day tours and cross-border transfers between destinations in the Victoria Falls region.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/kazungula_ferry_bridge_1796146399164.jpg"
    ]
  },
  {
    "rank": 247,
    "id": "top-256-mikango-safari",
    "name": "Mikango Safari",
    "rating": 5,
    "reviewCount": 11,
    "categoryLabel": "Eco Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Verify current prices, package inclusions & availability directly with operator",
    "shortDescription": "A wildlife safari provider offering budget-friendly, family-oriented and customizable 4x4 safari experiences and accommodation packages with licensed local guides.",
    "imageUrl": "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg",
    "galleryImages": [
      "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 248,
    "id": "top-257-zambia-data-esim",
    "name": "Zambia Data eSIM from 0.5GB daily to 20GB 30 Days",
    "categoryLabel": "Gear Rentals",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Couples",
      "Families with children"
    ],
    "verificationNote": "Category & directory fit pending review (digital telecommunications eSIM product vs physical Gear Rentals or tourist attraction)",
    "shortDescription": "Digital connectivity product offering Zambia eSIM mobile data plans (0.5GB daily to 20GB over 30 days) with QR-code delivery, digital activation and reduced-speed data thereafter.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 249,
    "id": "top-258-brian-s-travel-and-tours",
    "name": "Brian. S. Travel And Tours",
    "rating": 4.4,
    "reviewCount": 11,
    "categoryLabel": "Bike Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Livingstone",
    "verificationNote": "Category verification pending (verify whether Bike Tours accurately represents main services)",
    "shortDescription": "Livingstone-based tour operator offering game and river activities across Southern Africa. Verify whether Bike Tours accurately represents its main services.",
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg"
    ]
  },
  {
    "rank": 250,
    "id": "top-259-bushride",
    "name": "Bushride",
    "rating": 4.6,
    "reviewCount": 19,
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers",
      "Large groups"
    ],
    "shortDescription": "Offers private chauffeur-driven transfers and 4x4 vehicle hire for self-drive travel in Zambia and Malawi, including equipped 4x4 vehicles.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 251,
    "id": "top-260-felix-safaris-and-tours",
    "name": "FELIX SAFARIS AND TOURS",
    "rating": 5,
    "reviewCount": 6,
    "categoryLabel": "Air Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone / Victoria Falls",
    "verificationNote": "Category verification pending (verify whether Air Tours / Helicopter Tours reflects confirmed services)",
    "shortDescription": "Livingstone-based tour provider offering guided Victoria Falls visits, wildlife safaris and land, water and air activities.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 252,
    "id": "top-261-adorable-travel-and-tours",
    "name": "Adorable Travel and Tours",
    "rating": 4.8,
    "reviewCount": 27,
    "categoryLabel": "Cultural Tours",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based tour operator organizing adventure, cultural, safari and river-cruise experiences for visitors exploring Zambia.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
      "/src/assets/images/zambia_traditional_cooking_class_1796160413608.jpg"
    ]
  },
  {
    "rank": 253,
    "id": "top-262-hot-tires-tours-zambia",
    "name": "Hot Tires Tours Zambia",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based tour and transport provider offering visitor transfers, airport pickups, travel coordination and tourism activities around Livingstone and across Zambia.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ],
    "rating": 4.9,
    "reviewCount": 16,
    "verificationNote": "Primary Taxis & Shuttles listing consolidated with unverified Boat Tours variant"
  },
  {
    "rank": 254,
    "id": "top-263-ramjet-tours-and-safaris",
    "name": "Ramjet Tours & Safaris",
    "rating": 5,
    "reviewCount": 20,
    "categoryLabel": "Eco Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "verificationNote": "Further service & destination details to be verified",
    "shortDescription": "Livingstone-based tour and safari operator offering eco-friendly land and river travel experiences across Zambia and Southern Africa.",
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ],
    "location": "Livingstone"
  },
  {
    "rank": 255,
    "id": "top-264-shepherd-taxi-and-tours",
    "name": "Shepherd Taxi and Tours",
    "rating": 4.7,
    "reviewCount": 27,
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "verificationNote": "Category verification pending (verify whether 4WD, ATV & Off-Road Tours reflects services)",
    "shortDescription": "Livingstone-based tour operator offering adventure and travel experiences. Verify whether the supplied 4WD, ATV & Off-Road Tours category accurately reflects its services.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 256,
    "id": "top-265-benard-taxis-and-tours-zambia",
    "name": "Benard Taxi's and tours Zambia",
    "rating": 5,
    "reviewCount": 4,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based tour agency offering guided sightseeing, wildlife and African travel experiences.",
    "imageUrl": "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
    "galleryImages": [
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 257,
    "id": "top-266-kayak-the-zambezi-day-trips",
    "name": "Kayak The Zambezi Day Trips",
    "rating": 4.8,
    "reviewCount": 22,
    "categoryLabel": "Kayaking & Canoeing",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Zambezi River",
    "shortDescription": "Offers kayaking instruction and inflatable kayak trips on the Zambezi River, with guides supporting participants of different skill levels.",
    "imageUrl": "/src/assets/images/zambezi_kayak_rapids_adventure_1796159182188.jpg",
    "galleryImages": [
      "/src/assets/images/zambezi_kayak_rapids_adventure_1796159182188.jpg",
      "/src/assets/images/lower_zambezi_canoe_safari_1796159180189.jpg"
    ]
  },
  {
    "rank": 258,
    "id": "top-267-j-and-l-private-safaris",
    "name": "J&l Private Safaris",
    "rating": 5,
    "reviewCount": 8,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Lower Zambezi National Park",
    "verificationNote": "Further service details to be verified",
    "shortDescription": "Private safari provider with customer feedback recommending its services for visitors to Lower Zambezi National Park. Further service details should be verified.",
    "imageUrl": "/src/assets/images/lower_zambezi_canoe_safari_1796159180189.jpg",
    "galleryImages": [
      "/src/assets/images/lower_zambezi_canoe_safari_1796159180189.jpg",
      "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg"
    ]
  },
  {
    "rank": 259,
    "id": "top-268-daisy-tours-zambia",
    "name": "Daisy Tours Zambia",
    "rating": 5,
    "reviewCount": 10,
    "categoryLabel": "Nature & Wildlife Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "verificationNote": "Neutral placeholder · Specific activities & destinations to be verified",
    "shortDescription": "Tour provider offering guided travel experiences in Zambia. Customer feedback highlights the guide's reliability and local knowledge; verify specific activities and destinations.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 260,
    "id": "top-269-the-gateway-adventures",
    "name": "The Gateway Adventures",
    "rating": 5,
    "reviewCount": 6,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Zambia-based travel company offering tailor-made experiences across Southern Africa, including wildlife safaris, cultural tours, holiday packages and flight arrangements.",
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg"
    ]
  },
  {
    "rank": 261,
    "id": "top-270-bush-world-adventures",
    "name": "Bush World Adventures",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Couples",
      "Families with children"
    ],
    "verificationNote": "Neutral placeholder · Specific transport & tour services to be verified",
    "shortDescription": "Adventure and travel provider offering visitor experiences and travel services. Verify specific transport and tour services before publishing additional details.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 262,
    "id": "top-271-renka-adventures",
    "name": "Renka Adventures",
    "rating": 5,
    "reviewCount": 3,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone / Victoria Falls",
    "shortDescription": "Livingstone-based tour and adventure operator offering guided Victoria Falls tours, game drives, Chobe day trips, airport transfers, shuttle services, car hire, accommodation bookings and guided town tours.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 263,
    "id": "top-272-ntanda-ventures",
    "name": "Ntanda Ventures",
    "rating": 5,
    "reviewCount": 8,
    "categoryLabel": "Eco Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Tour and safari operator offering nature and cultural experiences in Zambia, including organised multi-park safari itineraries.",
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg"
    ]
  },
  {
    "rank": 264,
    "id": "top-273-treemma-travel-and-tours",
    "name": "Treemma Travel & Tours",
    "rating": 5,
    "reviewCount": 30,
    "categoryLabel": "Nature & Wildlife Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Outdoor Activities",
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls / Livingstone area",
    "shortDescription": "Tour operator offering adventure activities, including baobab tree climbing, often combined with guided Victoria Falls tours.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 265,
    "id": "top-274-marula-lodge-safaris",
    "name": "Marula Lodge Safaris",
    "rating": 2.9,
    "reviewCount": 7,
    "categoryLabel": "Nature & Wildlife Tours",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "verificationNote": "Distinguish Marula Lodge accommodation property from safari activities; verify game-drive operations",
    "shortDescription": "Safari and accommodation experience associated with Marula Lodge, featuring a riverside setting, wildlife viewing and game drives.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ]
  },
  {
    "rank": 266,
    "id": "top-275-mwabonwa-cultural-experiences",
    "name": "Mwabonwa Cultural Experiences",
    "rating": 4.8,
    "reviewCount": 11,
    "categoryLabel": "Cultural Tours",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Offers cultural experiences that introduce visitors to Zambian people, traditions and local communities.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
      "/src/assets/images/zambia_traditional_cooking_class_1796160413608.jpg"
    ]
  },
  {
    "rank": 267,
    "id": "top-276-safari-wild-tours",
    "name": "Safari Wild Tours",
    "rating": 4.9,
    "reviewCount": 11,
    "categoryLabel": "Helicopter Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Category verification pending (verify whether Helicopter Tours reflects transport & safari services)",
    "shortDescription": "Tour operator arranging activities around Zambia, including airport transfers and safari experiences. Verify whether Helicopter Tours is the correct primary category.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 268,
    "id": "top-277-livingstone-lourie-safari-ltd",
    "name": "Livingstone Lourie Safari Ltd",
    "rating": 4.8,
    "reviewCount": 18,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Large groups",
      "Solo travellers",
      "Couples"
    ],
    "location": "Livingstone",
    "shortDescription": "Tour operator offering cultural and historical tours, customised safaris and travel packages for families, groups and independent travellers.",
    "imageUrl": "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg",
    "galleryImages": [
      "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 269,
    "id": "top-278-drift-africa-tours",
    "name": "Drift Africa Tours",
    "rating": 4.2,
    "reviewCount": 34,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Livingstone / Victoria Falls",
    "verificationNote": "Third-party provider dispute mentioned in external review text requires verification before attribution",
    "shortDescription": "Tour operator offering guided Victoria Falls tours, Zambia safaris, Livingstone activities, Chobe day trips, Zambezi cruises, helicopter flights, game drives and cultural experiences.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg"
    ]
  },
  {
    "rank": 270,
    "id": "top-279-patience-mwila",
    "name": "patience mwila",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Bar, Club & Pub Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nightlife"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Couples",
      "Large groups"
    ],
    "location": "Lusaka",
    "verificationNote": "Neutral placeholder · Independent event planner; specific tours/services to be verified",
    "shortDescription": "Lusaka-based entrepreneur and event planner offering local social and nightlife knowledge. Verify specific tours or services offered before publishing additional details.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 271,
    "id": "top-280-twaala-village-farm-camp-rufunsa",
    "name": "Twaala Village Farm Camp Rufunsa",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Historical & Heritage Tours",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Historical Sites",
      "Farms & Gardens"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Couples",
      "Solo travellers"
    ],
    "location": "Rufunsa",
    "verificationNote": "Neutral placeholder · Rural farm camp; visitor activities & facilities to be verified",
    "shortDescription": "Farm camp in Rufunsa associated with rural and heritage tourism. Specific visitor activities and facilities should be verified.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 272,
    "id": "top-281-lusaka-zambia-destination-review",
    "name": "Lusaka, Zambia",
    "categoryLabel": "Cultural Tours",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [],
    "isTravellersChoice": false,
    "goodFor": [],
    "location": "Lusaka",
    "verificationNote": "Unpublished / Review Pending · Generic geographic destination listing (not a specific verified business or operator)",
    "shortDescription": "The supplied name identifies a destination rather than a clearly identifiable tour operator or attraction. Marked for administrative review until a specific operator or experience is identified.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 273,
    "id": "top-282-victoria-falls-guided-tours",
    "name": "Victoria Falls Guided Tours",
    "rating": 4.9,
    "reviewCount": 30,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Sights & Landmarks",
      "Waterfalls"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Victoria Falls / Livingstone",
    "shortDescription": "Offers guided visits to Victoria Falls with experienced local guides who provide information about the natural landmark and its surroundings.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 274,
    "id": "top-283-wamuwalu-tours-limited",
    "name": "Wamuwalu Tours Limited",
    "rating": 4.7,
    "reviewCount": 3,
    "categoryLabel": "Historical & Heritage Tours",
    "headerCategories": [
      "Attractions",
      "Museums & Heritage",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Historical Sites",
      "Boat Tours & Water Sports"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Locally based Livingstone tour operator offering experiences around Victoria Falls and the surrounding region, including guided tours, cruises and other excursions.",
    "imageUrl": "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
    "galleryImages": [
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg"
    ]
  },
  {
    "rank": 275,
    "id": "top-284-holiday-shuttle-services",
    "name": "Holiday Shuttle Services",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Couples",
      "Families with children"
    ],
    "verificationNote": "Neutral placeholder · Specific routes, operating locations & services to be verified",
    "shortDescription": "Shuttle and transport service. Specific routes, operating locations and services should be verified.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 276,
    "id": "top-285-zambezi-expedition-travel-and-tours",
    "name": "Zambezi Expedition Travel and Tours",
    "rating": 5,
    "reviewCount": 7,
    "categoryLabel": "Nature & Wildlife Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls, Zimbabwe",
    "verificationNote": "Zimbabwe-based operator · Verify Zambia operating coverage before presenting as Zambia-based",
    "shortDescription": "Tour operator described in source records as based in Victoria Falls, Zimbabwe, offering tourism experiences in the region. Operating location and Zambia service coverage require verification.",
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 277,
    "id": "top-286-nick-travel-and-tours",
    "name": "Nick Travel and Tours",
    "rating": 5,
    "reviewCount": 8,
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone / Victoria Falls region",
    "shortDescription": "Livingstone-region tour operator offering local excursions, rhino walks, Victoria Falls tours, walking safaris, nature experiences and airport transfers led by local guides.",
    "imageUrl": "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
    "galleryImages": [
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ],
    "verificationNote": "Consolidated duplicate listing previously named Nick Safaris and Tours"
  },
  {
    "rank": 278,
    "id": "top-287-conrad-tours-and-safaris",
    "name": "Conrad Tours and Safaris",
    "rating": 5,
    "reviewCount": 16,
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Historical Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Victoria Falls / National Parks",
    "shortDescription": "Zambia travel provider offering tours, safaris, transfers, taxi services, accommodation bookings and transport arrangements, covering Victoria Falls, national parks, culture and history.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg"
    ],
    "verificationNote": "Category scope verification pending (offers safaris, tours & accommodation bookings alongside taxi/transfer services)"
  },
  {
    "rank": 279,
    "id": "top-288-african-joined-tours-and-safaris",
    "name": "African Joined Tours and Safaris",
    "rating": 4,
    "reviewCount": 23,
    "categoryLabel": "Boat Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Zambian-owned tour operator based in Livingstone, offering itineraries and travel experiences around Victoria Falls and the surrounding region.",
    "imageUrl": "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
    "galleryImages": [
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 280,
    "id": "top-289-fresh-wolf-barbershop",
    "name": "Fresh Wolf Barbershop",
    "categoryLabel": "Spas",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers"
    ],
    "verificationNote": "Category & directory fit verification pending (barbershop listing vs Spas / visitor attraction) · Business details to be verified",
    "shortDescription": "The supplied business name indicates a barbershop rather than a conventional spa. Category and business details are flagged for verification before publishing.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 281,
    "id": "top-290-the-ultra-portfolio-zambia-and-victoria-falls",
    "name": "The Ultra Portfolio | Zambia & Victoria Falls",
    "rating": 5,
    "reviewCount": 11,
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Victoria Falls / Zambia",
    "shortDescription": "Travel company offering tailor-made journeys, transfers and tourism experiences across Zambia and the Victoria Falls region, using a fleet that includes SUVs, 4x4s and passenger vehicles.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ]
  },
  {
    "rank": 282,
    "id": "top-291-kwelan",
    "name": "Kwelan",
    "rating": 5,
    "reviewCount": 4,
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Car rental service · Verify primary category vs 4WD, ATV & Off-Road Tours",
    "shortDescription": "Zambian car rental company offering vehicle hire for business and leisure travellers, including compact cars, SUVs, 4x4s and luxury vehicles.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 283,
    "id": "top-292-sightsee-tours-and-travel",
    "name": "Sightsee Tours & Travel",
    "rating": 5,
    "reviewCount": 5,
    "categoryLabel": "Adrenaline & Extreme Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Livingstone",
    "shortDescription": "Tour operator offering experiences across Livingstone, Zimbabwe, Chobe and other destinations in Zambia and the surrounding region.",
    "imageUrl": "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
      "/src/assets/images/livingstone_quad_bike_trail_1796160415137.jpg"
    ]
  },
  {
    "rank": 284,
    "id": "top-295-jamelia-car-rentals-ltd",
    "name": "Jamelia Car Rentals Ltd",
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Lusaka & Livingstone",
    "verificationNote": "Car rental service · Verify primary category vs 4WD, ATV & Off-Road Tours",
    "shortDescription": "Transportation and vehicle rental company operating in Lusaka and Livingstone, offering car rental and tours for individuals and businesses.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 285,
    "id": "top-296-rimor-tours-limited",
    "name": "Rimor Tours Limited",
    "rating": 4.8,
    "reviewCount": 5,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Travel and tour agency operating in Zambia and Finland, offering cultural experiences and guided tours that introduce visitors to Zambia and its people.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 286,
    "id": "top-297-zambezi-expeditions",
    "name": "Zambezi Expeditions",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Sightseeing Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "location": "Upper Zambezi River",
    "shortDescription": "Offers bespoke, intimate boat tours on the Upper Zambezi River, with opportunities to observe river wildlife while enjoying refreshments.",
    "imageUrl": "/src/assets/images/lower_zambezi_canoe_safari_1796159180189.jpg",
    "galleryImages": [
      "/src/assets/images/lower_zambezi_canoe_safari_1796159180189.jpg",
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg"
    ]
  },
  {
    "rank": 287,
    "id": "top-298-nates-african-expeditions",
    "name": "Nate's African Expeditions",
    "rating": 4.3,
    "reviewCount": 6,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Lusaka",
    "verificationNote": "Independent Lusaka-based tour provider",
    "shortDescription": "Independent Lusaka-based tour provider offering customised private guided tours throughout Zambia.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg"
    ]
  },
  {
    "rank": 288,
    "id": "top-299-zambezi-sunset-trails-and-tours",
    "name": "Zambezi Sunset Trails & Tours",
    "rating": 5,
    "reviewCount": 3,
    "categoryLabel": "Adrenaline & Extreme Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Verify whether Adrenaline & Extreme Tours reflects wildlife, safari & cultural focus",
    "shortDescription": "Tour operator offering wildlife, safari and cultural experiences with local guides, including excursions around Zambia's natural attractions.",
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
      "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg"
    ]
  },
  {
    "rank": 289,
    "id": "top-300-divine-travel-and-tours",
    "name": "Divine Travel and Tours",
    "rating": 5,
    "reviewCount": 5,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "shortDescription": "Travel company arranging holiday packages for groups and independent travellers seeking new destinations and travel experiences.",
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ]
  },
  {
    "rank": 290,
    "id": "top-301-wayawaya-handmade-in-zambia",
    "name": "Wayawaya Handmade In Zambia",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Lessons & Workshops",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Shopping & Markets"
    ],
    "attractionTypes": [
      "Art Galleries",
      "Shopping",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "A Zambian handmade arts and crafts destination offering visitors an opportunity to explore locally created artwork and creative experiences.",
    "imageUrl": "/src/assets/images/zambian_art_gallery_1796089528050.jpg",
    "galleryImages": [
      "/src/assets/images/zambian_art_gallery_1796089528050.jpg",
      "/src/assets/images/tribal_textiles_workshop_1796149330200.jpg"
    ]
  },
  {
    "rank": 291,
    "id": "top-302-lusacars-car-hire",
    "name": "Lusacars Car Hire",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Lusaka",
    "shortDescription": "Lusaka-based car rental company offering economy hatchbacks, sedans and full-size 4x4 vehicles for tourists and business travellers.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 292,
    "id": "top-303-ngoma-camp-and-campsite-kafue-national-park",
    "name": "Ngoma Camp and Campsite, Kafue National Park",
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Kafue National Park",
    "verificationNote": "Category verification pending (description primarily identifies a campsite)",
    "shortDescription": "A camping facility in the southern section of Kafue National Park, near the Ngoma Department of National Parks and Wildlife headquarters, with drinking water, solar power and ablution facilities.",
    "imageUrl": "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg",
    "galleryImages": [
      "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg"
    ]
  },
  {
    "rank": 293,
    "id": "top-304-traversent-car-rental",
    "name": "Traversent Car Rental",
    "rating": 5,
    "reviewCount": 2,
    "categoryLabel": "Multi-day Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Lusaka",
    "verificationNote": "Category verification pending (car rental service vs Multi-day Tours)",
    "shortDescription": "Car rental service offering sedans, SUVs and 4x4 vehicles in Lusaka, with vehicle pickup arrangements for city travel and trips to surrounding destinations.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 294,
    "id": "top-305-hitler-livingstone-guide",
    "name": "Hitler",
    "rating": 5,
    "reviewCount": 2,
    "categoryLabel": "Walking Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Livingstone",
    "verificationNote": "Neutral placeholder · Identity/name verification pending before publication (guide Hitler Hamwandi)",
    "shortDescription": "Livingstone-based local guide Hitler Hamwandi, offering visitors guided experiences and local insights into Livingstone and its culture. Flagged for identity/name verification prior to publication.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 295,
    "id": "top-307-african-thunder-travel-and-tours",
    "name": "African Thunder Travel and Tours",
    "rating": 5,
    "reviewCount": 2,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Lusaka",
    "shortDescription": "Zambian travel company based in Lusaka, offering personalized wildlife safaris, cultural excursions, travel documentation support and locally connected tours across Zambia and Southern Africa.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg"
    ]
  },
  {
    "rank": 296,
    "id": "top-308-try-zambia",
    "name": "Try Zambia",
    "categoryLabel": "Helicopter Tours",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Category verification pending (online travel booking platform rather than Helicopter Tours operator)",
    "shortDescription": "Online travel platform promoting Zambia and providing travel information and booking services for local and international visitors.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 297,
    "id": "top-309-nepherty-safaris-and-tours",
    "name": "Nepherty Safaris And Tours",
    "rating": 4.7,
    "reviewCount": 3,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based tour operator offering organized and customized tours and safari experiences.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg"
    ]
  },
  {
    "rank": 298,
    "id": "top-310-destined-travel-and-tours",
    "name": "Destined Travel and Tours",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "River Rafting & Tubing",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Category verification pending (airport transfers & organised travel vs River Rafting & Tubing)",
    "shortDescription": "Tour and transport provider specializing in airport transfers and organized travel services, with an emphasis on reliable, comfortable and professional service.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 299,
    "id": "top-311-sanatsconcierge",
    "name": "Sanatsconcierge",
    "categoryLabel": "City Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls",
    "shortDescription": "Concierge service providing pre-arrival travel coordination and curated Victoria Falls experiences, including hotel readiness arrangements and private airport transfers.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 300,
    "id": "top-312-winning-travel-and-tours",
    "name": "Winning Travel And Tours",
    "rating": 3.6,
    "reviewCount": 5,
    "categoryLabel": "City Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls",
    "shortDescription": "Tour and transport operator serving visitors to Victoria Falls, with experiences that include guided sightseeing and nearby village visits.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 301,
    "id": "top-313-likumbi-travel-and-tours-ltd",
    "name": "Likumbi Travel and Tours Ltd",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Cultural Tours",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Zambia-based tour operator showcasing local culture, landscapes and traditions, including opportunities to learn about the Luvale community and the Likumbi Lya Mize ceremony.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
      "/src/assets/images/tribal_textiles_workshop_1796149330200.jpg"
    ]
  },
  {
    "rank": 302,
    "id": "top-315-royal-tours-zambia",
    "name": "Royal Tours Zambia",
    "rating": 3.4,
    "reviewCount": 5,
    "categoryLabel": "Bike Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "verificationNote": "Category verification pending (verify Bike Tours vs tours & safaris)",
    "shortDescription": "Zambia-based tour operator headquartered in Livingstone, specializing in tours and safaris across Southern Africa.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 303,
    "id": "top-316-kingdom-expeditions-africa",
    "name": "Kingdom Expeditions Africa",
    "rating": 5,
    "reviewCount": 3,
    "categoryLabel": "River Rafting & Tubing",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Victoria Falls & Livingstone",
    "shortDescription": "Adventure tour operator offering experiences around Victoria Falls and Livingstone within the wider Kavango-Zambezi Transfrontier Conservation Area.",
    "imageUrl": "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
      "/src/assets/images/zambezi_kayak_rapids_adventure_1796159182188.jpg"
    ]
  },
  {
    "rank": 304,
    "id": "top-317-momos-taxis-and-tours",
    "name": "Momo's Taxis and Tours",
    "rating": 5,
    "reviewCount": 3,
    "categoryLabel": "Adrenaline & Extreme Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "verificationNote": "Category verification pending (local taxi & tour service vs Adrenaline & Extreme Tours)",
    "shortDescription": "Local taxi and tour service in Livingstone, with visitor feedback highlighting wildlife viewing opportunities and local cultural knowledge.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 305,
    "id": "top-318-maibwe-travel-and-tours",
    "name": "Maibwe Travel and Tours",
    "rating": 5,
    "reviewCount": 5,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls & Zambezi region",
    "shortDescription": "Tour operator promoting safari and travel experiences across Zambia, including wildlife, walking safaris, Victoria Falls and the Zambezi region.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg"
    ]
  },
  {
    "rank": 306,
    "id": "top-319-bobo-camp",
    "name": "Bobo Camp",
    "categoryLabel": "Day Trips",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children"
    ],
    "location": "Victoria Falls & Mosi-oa-Tunya National Park",
    "verificationNote": "Operator location & current availability to be verified",
    "shortDescription": "Tourism experience featuring helicopter flights over Victoria Falls and Mosi-oa-Tunya National Park, including flights into and out of Batoka Gorge followed by a four-course picnic meal.",
    "imageUrl": "/src/assets/images/batoka_sky_helicopter_falls_1796149132621.jpg",
    "galleryImages": [
      "/src/assets/images/batoka_sky_helicopter_falls_1796149132621.jpg",
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg"
    ]
  },
  {
    "rank": 307,
    "id": "top-320-fawlty-towers-lodge",
    "name": "Fawlty Towers Lodge",
    "rating": 4.7,
    "reviewCount": 3,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Couples",
      "Large groups",
      "Budget-friendly"
    ],
    "location": "Livingstone / Victoria Falls",
    "verificationNote": "Category verification pending (supplied information primarily describes an accommodation lodge)",
    "shortDescription": "Livingstone accommodation provider associated with African Horizons, offering access to accommodation, activities and safari experiences near Victoria Falls.",
    "imageUrl": "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg",
    "galleryImages": [
      "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg",
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ]
  },
  {
    "rank": 308,
    "id": "top-321-hillcrest-safari",
    "name": "Hillcrest Safari",
    "rating": 5,
    "reviewCount": 4,
    "categoryLabel": "Helicopter Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Category verification pending (verify Helicopter Tours vs wildlife & safari tours)",
    "shortDescription": "Safari and travel operator offering wildlife experiences, adventure activities and guided journeys through Zambia's natural landscapes.",
    "imageUrl": "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg"
    ]
  },
  {
    "rank": 309,
    "id": "top-322-amiable-tours-and-safaris",
    "name": "Amiable Tours and Safaris",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone / Victoria Falls region",
    "shortDescription": "Livingstone-based tour operator offering safari and adventure experiences around Victoria Falls and the surrounding region.",
    "imageUrl": "/src/assets/images/livingstone_quad_bike_trail_1796160415137.jpg",
    "galleryImages": [
      "/src/assets/images/livingstone_quad_bike_trail_1796160415137.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 310,
    "id": "top-323-lusaka-airport-transfers",
    "name": "Lusaka Airport Transfers",
    "rating": 1,
    "reviewCount": 1,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Couples",
      "Families with children"
    ],
    "location": "Kenneth Kaunda International Airport, Lusaka",
    "verificationNote": "Category verification pending (primarily airport transportation rather than Private Tours)",
    "shortDescription": "Private airport transfer service connecting travellers to and from Kenneth Kaunda International Airport in Lusaka.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 311,
    "id": "top-324-tour-all-africa",
    "name": "Tour All Africa",
    "rating": 4,
    "reviewCount": 24,
    "categoryLabel": "Cultural Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Licensed Livingstone-based tour operator offering day trips and multi-day mobile safaris across national parks in Zambia, Botswana, Zimbabwe and wider Southern Africa.",
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 312,
    "id": "top-325-livingstone-explore-africa-wildlife-and-safaris",
    "name": "Livingstone Explore Africa Wildlife & Safaris",
    "rating": 5,
    "reviewCount": 2,
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone & South Luangwa",
    "verificationNote": "Category verification pending (wildlife & safari operator vs Taxis & Shuttles)",
    "shortDescription": "Zambian wildlife and safari tour operator based in Livingstone, providing personalized safari experiences and walking safaris across national parks in Zambia including South Luangwa.",
    "imageUrl": "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
    "galleryImages": [
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
      "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg"
    ]
  },
  {
    "rank": 313,
    "id": "top-326-owens-tours-and-safaris-duplicate-check",
    "name": "Owen's Tours and Safaris",
    "rating": 5,
    "reviewCount": 3,
    "categoryLabel": "Adrenaline & Extreme Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone / Victoria Falls",
    "verificationNote": "Identity & relationship verification pending (source notes relate to Owen's Taxi and Tours)",
    "shortDescription": "Livingstone-based tour operator offering visitor experiences around Victoria Falls, combining adventure activities with organized travel services.",
    "imageUrl": "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 314,
    "id": "top-328-frontera-travel-and-tours-safari-experts",
    "name": "Frontera Travel & Tours - Safari Experts",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Multi-day Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Zambian-owned travel company offering locally rooted and customized travel experiences across Africa.",
    "imageUrl": "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ]
  },
  {
    "rank": 315,
    "id": "top-329-the-real-lusaka-by-natasha",
    "name": "The Real Lusaka by Natasha",
    "rating": 5,
    "reviewCount": 8,
    "categoryLabel": "Walking Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Sights & Landmarks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Lusaka",
    "verificationNote": "Independent Lusaka local guide",
    "shortDescription": "Guided Lusaka city experiences led by a locally born and raised guide with more than ten years of professional guiding experience.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
      "/src/assets/images/new_soweto_market_lusaka_1796149131676.jpg"
    ]
  },
  {
    "rank": 316,
    "id": "top-330-isa-adventures-limited",
    "name": "Isa Adventures Limited",
    "rating": 4.6,
    "reviewCount": 5,
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Category verification pending (guided travel & partner tours vs Taxis & Shuttles)",
    "shortDescription": "Tour operator founded in 2022, offering guided travel experiences across Southern Africa and coordinating services with local partners.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 317,
    "id": "top-331-nahubwe-safari-lodge",
    "name": "Nahubwe Safari Lodge, Kafue National Park, Africa, Zambia",
    "rating": 1,
    "reviewCount": 1,
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Lake Itezhi-Tezhi, Kafue National Park",
    "verificationNote": "Category verification pending (description identifies a safari lodge & operator rather than Taxis & Shuttles)",
    "shortDescription": "Safari lodge and tour operator located near Kafue National Park, on the banks of Lake Itezhi-Tezhi, offering safari and tourism experiences.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ]
  },
  {
    "rank": 318,
    "id": "top-332-brown-l-b-travel-and-tours",
    "name": "Brown L B Travel and Tours",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Boat Tours & Water Sports"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Zambian travel company offering activities including game drives, birdwatching, boat cruises and cultural tours.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 319,
    "id": "top-333-muzanga-foundation",
    "name": "Muzanga Foundation",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Community-focused organization arranging authentic village tours in collaboration with local Zambian communities alongside community development initiatives.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 320,
    "id": "top-334-brightpath-travel",
    "name": "Brightpath Travel",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers"
    ],
    "shortDescription": "Specialist mobile safari operator offering wildlife, birdwatching and photography journeys across Zambia, planned and guided by experienced professionals.",
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg"
    ]
  },
  {
    "rank": 321,
    "id": "top-335-hachituba-sichalwe",
    "name": "Hachituba Sichalwe",
    "categoryLabel": "Day Trips",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Couples"
    ],
    "verificationNote": "Category & directory fit pending review (description identifies furnished apartment accommodation rather than a day-trip experience)",
    "shortDescription": "Furnished apartment accommodation in a secure, family-friendly environment. Flagged for verification because the description identifies accommodation rather than a day-trip attraction.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 322,
    "id": "top-336-dixons-safari-tour",
    "name": "Dixon's Safari Tour",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Day Trips",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Nature & Parks",
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Mosi-oa-Tunya National Park",
    "shortDescription": "Guided safari experiences in Mosi-oa-Tunya National Park featuring rhino viewing opportunities, led by a guide with approximately 30 years of touring experience.",
    "imageUrl": "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
    "galleryImages": [
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg"
    ]
  },
  {
    "rank": 323,
    "id": "top-337-must-try-zambia-tours",
    "name": "Must Try Zambia Tours",
    "rating": 5,
    "reviewCount": 3,
    "categoryLabel": "Day Trips",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Lusaka",
    "shortDescription": "Lusaka-based guided tours combining local knowledge, cultural discovery and city exploration.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 324,
    "id": "top-338-exploration-africa-wildlife-and-safaris",
    "name": "Exploration Africa Wildlife And Safaris",
    "rating": 5,
    "reviewCount": 2,
    "categoryLabel": "Multi-day Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based safari operator specializing in multi-day activities in Zambia and Malawi, with customizable itineraries.",
    "imageUrl": "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
      "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg"
    ]
  },
  {
    "rank": 325,
    "id": "top-339-mangoli-travel-and-tours",
    "name": "Mangoli Travel and Tours",
    "rating": 5,
    "reviewCount": 4,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls",
    "shortDescription": "Tour and transport provider offering airport transfers, tourist transfers and packaged experiences around Victoria Falls.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 326,
    "id": "top-340-city-drive-rent-a-car",
    "name": "City Drive Rent A Car",
    "rating": 2.7,
    "reviewCount": 7,
    "categoryLabel": "Self-Guided Tours & Rentals",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Budget-friendly"
    ],
    "verificationNote": "Service-quality & safety review pending before verification (customer feedback reports vehicle condition, safety & refund concerns)",
    "shortDescription": "Car rental company offering low-cost vehicle hire, with branches serving multiple Zambian cities. Flagged for administrative service-quality review prior to verification.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 327,
    "id": "top-341-the-mulube-adventure",
    "name": "The Mulube Adventure",
    "categoryLabel": "Cultural Tours",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Half-day adventure experience combining scenic drives, nature exploration, local encounters and refreshments.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 328,
    "id": "top-342-roland",
    "name": "Roland",
    "rating": 5,
    "reviewCount": 4,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Sights & Landmarks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Victoria Falls, Zimbabwe",
    "verificationNote": "Location verification pending (Zimbabwe-based private tour guide & travel planner)",
    "shortDescription": "Private tour guide and travel planner based in Victoria Falls, Zimbabwe, offering guided experiences focused on local stories, history and the natural beauty of the Zambezi region.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 329,
    "id": "top-343-chikondi-safaries-and-tours",
    "name": "Chikondi Safaris and Tours",
    "categoryLabel": "Multi-day Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based tour operator offering wildlife safaris, Victoria Falls experiences, cultural activities and guided learning about local fauna, flora and the natural environment.",
    "imageUrl": "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg",
    "galleryImages": [
      "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ],
    "verificationNote": "Verify relationship with similarly named Chikondi Travel and Tours (Victoria Falls)"
  },
  {
    "rank": 330,
    "id": "top-344-jimmy-m-safaris-and-tours",
    "name": "Jimmy M Safaris and Tours",
    "rating": 5,
    "reviewCount": 7,
    "categoryLabel": "Day Trips",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Victoria Falls / Zambia–Kasane route",
    "shortDescription": "Travel and transport provider offering airport transfers and road transportation services across Zambia, Victoria Falls and Kasane.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
      "/src/assets/images/kazungula_ferry_bridge_1796146399164.jpg"
    ]
  },
  {
    "rank": 331,
    "id": "top-345-smiles-travel-and-tour",
    "name": "Smiles Travel & Tour",
    "rating": 4.9,
    "reviewCount": 10,
    "categoryLabel": "Adrenaline & Extreme Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "verificationNote": "Category verification pending (verify Adrenaline & Extreme Tours vs destination management services)",
    "shortDescription": "Family-owned destination management company based in Livingstone, Zambia, providing organized tourism and visitor experiences.",
    "imageUrl": "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 332,
    "id": "top-346-muke-village-tour",
    "name": "Muke Village Tour",
    "rating": 5,
    "reviewCount": 2,
    "categoryLabel": "Cultural Tours",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Cultural village-tour experience offering visitors an opportunity to explore local community life and traditions.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 333,
    "id": "top-347-aquafalls-adventures",
    "name": "Aquafalls Adventures",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Livingstone",
    "verificationNote": "Category verification pending (advertised helicopter, Chobe & bungee activities extend beyond safaris)",
    "shortDescription": "Livingstone-based adventure provider offering helicopter tours, Chobe game drives and bungee-jumping experiences.",
    "imageUrl": "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg"
    ]
  },
  {
    "rank": 334,
    "id": "top-349-k-one-adventure-focus-and-tours",
    "name": "K-One Adventure Focus & Tours",
    "rating": 5,
    "reviewCount": 7,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls & Livingstone",
    "shortDescription": "Tour operator offering Victoria Falls and Livingstone travel experiences, holiday packages and organized trips.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg"
    ]
  },
  {
    "rank": 335,
    "id": "top-350-sky-view-drone-services",
    "name": "Sky View Drone Services",
    "categoryLabel": "Nature & Wildlife Tours",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [],
    "isTravellersChoice": false,
    "goodFor": [],
    "verificationNote": "Category & directory fit pending review (commercial drone services do not establish a tourism or wildlife-tour service)",
    "shortDescription": "Drone technology and aerial services provider working across sectors including security, construction and agriculture. Flagged for verification regarding tourism directory fit.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 336,
    "id": "top-353-buffalo-eye-travel-and-tours",
    "name": "Buffalo Eye Travel and Tours",
    "categoryLabel": "Bar, Club & Pub Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Category verification pending (transfers, game drives & wildlife tours vs Bar, Club & Pub Tours / Helicopter Tours)",
    "shortDescription": "Tour operator offering airport transfers, accommodation arrangements, game drives, Chobe wildlife and waterways viewing, and guided visitor experiences.",
    "imageUrl": "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 337,
    "id": "top-354-egret-travel-and-tours",
    "name": "EGRET TRAVEL AND TOURS",
    "rating": 3,
    "reviewCount": 2,
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Historical Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Regional travel and tour company operating across Zambia, Botswana, Zimbabwe and Namibia, offering transfers, safaris, historical and cultural tours.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 338,
    "id": "top-355-mike-travel-and-tours",
    "name": "Mike Travel and Tours",
    "categoryLabel": "River Rafting & Tubing",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "verificationNote": "Category verification pending (description covers lion walks & safaris rather than River Rafting & Tubing or Helicopter Tours)",
    "shortDescription": "Regional tour operator serving Zambia, Botswana and Zimbabwe, with services that include lion walks, game drives and safari experiences.",
    "imageUrl": "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg"
    ]
  },
  {
    "rank": 339,
    "id": "top-356-livingstone-bicycle",
    "name": "Livingstone Bicycle",
    "rating": 4,
    "reviewCount": 1,
    "categoryLabel": "Bike Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Livingstone",
    "shortDescription": "Guided bicycle tours exploring everyday life in Livingstone, including the Maramba African Market, community schools, historical buildings and local homes.",
    "imageUrl": "/src/assets/images/livingstone_bicycle_safari_tour_1796158229444.jpg",
    "galleryImages": [
      "/src/assets/images/livingstone_bicycle_safari_tour_1796158229444.jpg"
    ]
  },
  {
    "rank": 340,
    "id": "top-357-treck-africa-safaris",
    "name": "Treck Africa Safaris",
    "rating": 5,
    "reviewCount": 4,
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "verificationNote": "Category verification pending (regional safari tour operator vs Taxis & Shuttles)",
    "shortDescription": "Livingstone-based tour company operating across several countries, including Botswana, Zimbabwe and Namibia, and offering safari and travel experiences.",
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg"
    ]
  },
  {
    "rank": 341,
    "id": "top-360-onways-tours-and-transfers",
    "name": "Onways Tours And Transfers.",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based tour operator offering guided tourism experiences, wildlife safaris, airport transfers and regional transport services for local and international visitors.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 342,
    "id": "top-361-dash-safaris-and-tours-limited-activities",
    "name": "Dash Safaris And Tours Limited Activities",
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Boat Tours & Water Sports"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Tour operator offering game drives, rhino walking safaris, full-day safari experiences and boat cruises in Chobe National Park, with trips departing from Livingstone.",
    "imageUrl": "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg",
    "galleryImages": [
      "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg",
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg"
    ]
  },
  {
    "rank": 343,
    "id": "top-362-antioch-tours",
    "name": "Antioch Tours",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Tour operator offering township and remote-village walking tours, alongside customized experiences that introduce visitors to local communities, culture and everyday life in Zambia.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 344,
    "id": "top-363-authentic-village-tour-south-luangwa",
    "name": "Authentic village tour, South Luangwa",
    "categoryLabel": "Day Trips",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "South Luangwa",
    "shortDescription": "Community-based cultural experience in South Luangwa, allowing visitors to discover authentic village life and traditions through locally shared experiences.",
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 345,
    "id": "top-364-royal-route-adventures",
    "name": "Royal Route Adventures",
    "rating": 5,
    "reviewCount": 2,
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Zambian-owned tourism company offering safari game drives, tours, hotel reservations and travel services for leisure and business visitors.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg"
    ]
  },
  {
    "rank": 346,
    "id": "top-365-evans-p-travel-and-tours",
    "name": "Evans P. Travel and Tours",
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone / Victoria Falls region",
    "shortDescription": "Livingstone-based tour operator offering travel services and excursions around Livingstone and the Victoria Falls region.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 347,
    "id": "top-366-bush-cat-adventures",
    "name": "Bush Cat Adventures",
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Guided wildlife and cultural tourism experiences led by a professional guide with a focus on conservation, cultural immersion and responsible tourism.",
    "imageUrl": "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 348,
    "id": "top-368-jiranileo",
    "name": "Jiranileo",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Food Tours",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Shopping"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Food tourism platform connecting visitors with African culinary experiences, including traditional meals hosted in local homes and guided market visits.",
    "imageUrl": "/src/assets/images/zambia_traditional_cooking_class_1796160413608.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_traditional_cooking_class_1796160413608.jpg"
    ]
  },
  {
    "rank": 349,
    "id": "top-369-bundu-white-water-rafting",
    "name": "Bundu White Water Rafting",
    "rating": 4.5,
    "reviewCount": 2,
    "categoryLabel": "River Rafting & Tubing",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Outdoor Activities",
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "shortDescription": "Adventure operator offering half-day, full-day and multi-day white-water rafting experiences on the Zambezi River.",
    "imageUrl": "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
      "/src/assets/images/zambezi_kayak_rapids_adventure_1796159182188.jpg"
    ]
  },
  {
    "rank": 350,
    "id": "top-370-abseil-zambia-limited",
    "name": "Abseil Zambia Limited",
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [],
    "verificationNote": "Service verification & category confirmation pending (no service description supplied)",
    "shortDescription": "Tourism and adventure-related listing in Zambia. The supplied source does not provide a description of its services. Flagged for verification before publishing a detailed description or confirming the category.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 351,
    "id": "top-371-andrew-adventures",
    "name": "andrew adventures",
    "rating": 5,
    "reviewCount": 3,
    "categoryLabel": "Day Trips",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Boat Tours & Water Sports",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Tour operator offering game drives, boat cruises, walking safaris, village tours, rafting, canoeing and Chobe excursions.",
    "imageUrl": "/src/assets/images/lower_zambezi_canoe_safari_1796159180189.jpg",
    "galleryImages": [
      "/src/assets/images/lower_zambezi_canoe_safari_1796159180189.jpg",
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg"
    ]
  },
  {
    "rank": 352,
    "id": "top-372-victoria-falls-day-tour",
    "name": "Victoria Falls Day Tour",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Day Trips",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Waterfalls",
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls (Zambian side)",
    "shortDescription": "Guided day-tour experience exploring Victoria Falls from the Zambian side, offering visitors an opportunity to experience the natural wonder and its surrounding scenery.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 353,
    "id": "top-373-private-guided-tours-zambia",
    "name": "Private Guided Tours Zambia",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "shortDescription": "Photographic safari and tour company specializing in personalized adventure and nature experiences for independent travellers and small groups.",
    "imageUrl": "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ]
  },
  {
    "rank": 354,
    "id": "top-374-cuckoo-safaris",
    "name": "Cuckoo Safaris",
    "categoryLabel": "Walking Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Large groups",
      "Families with children",
      "Couples"
    ],
    "verificationNote": "Category verification pending (private cars, minibuses & coaches vs Walking Tours)",
    "shortDescription": "Tour operator offering private and customized travel experiences using private cars, minibuses and coaches, alongside tailored arrangements and group events.",
    "imageUrl": "/src/assets/images/zambia_intercity_coach_bus_1796158226090.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_intercity_coach_bus_1796158226090.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 355,
    "id": "top-375-taukani-travel-and-tours-limited",
    "name": "Taukani Travel And Tours limited",
    "categoryLabel": "Helicopter Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Large groups"
    ],
    "verificationNote": "Category verification pending (Helicopter Tours)",
    "shortDescription": "Travel company offering local holiday packages and customized tourism experiences designed to bring travellers together.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ]
  },
  {
    "rank": 356,
    "id": "top-376-mathews-moyo-tours-and-safaris",
    "name": "MATHEWS MOYO TOURS AND SAFARIS",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Safari operator offering guided wildlife and landscape experiences in Zambia, including customized safari journeys.",
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 357,
    "id": "top-377-car-rental-in-livingstone-and-lusaka",
    "name": "Car Rental in Livingstone and Lusaka",
    "categoryLabel": "Self-Guided Tours & Rentals",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone & Lusaka",
    "shortDescription": "Vehicle rental service operating in Livingstone and Lusaka, with rental arrangements also available for Victoria Falls and Kasane on request.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 358,
    "id": "top-378-hopeaka-safari-and-tours",
    "name": "Hopeaka Safari And Tours",
    "rating": 4,
    "reviewCount": 1,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based tour operator offering organized and tailor-made experiences, including game drives and Chobe day trips.",
    "imageUrl": "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg",
    "galleryImages": [
      "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg"
    ]
  },
  {
    "rank": 359,
    "id": "top-379-african-drongo-safaris",
    "name": "African Drongo Safaris",
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Zambian-owned wildlife, cultural and historical safari experiences led by a licensed local safari guide, guide trainer and 2015 award-winning guide with more than 14 years of experience.",
    "imageUrl": "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 360,
    "id": "top-380-frank-louw",
    "name": "Frank Louw",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "shortDescription": "Adventure and overland travel provider offering guided 4x4 journeys, exploration support and adventure equipment for outdoor experiences.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 361,
    "id": "top-381-zambian-vacations-and-tours",
    "name": "Zambian Vacations & Tours",
    "categoryLabel": "Helicopter Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Lusaka (serving Livingstone, South Luangwa & Lower Zambezi)",
    "verificationNote": "Category verification pending (holiday & safari packages vs Helicopter Tours / River Rafting / Taxis & Shuttles)",
    "shortDescription": "Zambian-owned travel company headquartered in Lusaka, offering day trips, multi-day tours, airport transfers and customized holiday packages across Livingstone, Victoria Falls, South Luangwa, Lower Zambezi, Tanzania, Kenya and Botswana.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 362,
    "id": "top-384-safari-acacia",
    "name": "Safari Acacia",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Safari operator creating customized wildlife travel experiences that combine adventure, comfort and responsible, sustainable tourism.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ]
  },
  {
    "rank": 363,
    "id": "top-385-chikondi-travel-and-tours-duplicate-check",
    "name": "Chikondi Travel and Tours",
    "categoryLabel": "Helicopter Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls",
    "verificationNote": "Category verification pending (Helicopter Tours) · Check relationship with Chikondi Safaris and Tours",
    "shortDescription": "Zambia-based travel operator offering transfers, tours and guided visitor experiences around Victoria Falls.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 364,
    "id": "top-386-ray-of-sunshine-adventures",
    "name": "Ray Of Sunshine Adventures",
    "rating": 5,
    "reviewCount": 4,
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Boat Tours & Water Sports",
      "Waterfalls"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based adventure and safari operator offering customized tours, river cruises, guided Victoria Falls visits and nearby game drives.",
    "imageUrl": "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
    "galleryImages": [
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 365,
    "id": "top-387-paramount-travel-and-tours",
    "name": "Paramount Travel and Tours",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Regional leisure and safari travel company offering experiences across Zambia, Zimbabwe, Botswana, Tanzania, South Africa and Malawi, including cultural experiences, wildlife safaris, transfers and shuttle services.",
    "imageUrl": "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg"
    ]
  },
  {
    "rank": 366,
    "id": "top-388-rapid-transfer-shuttle",
    "name": "Rapid Transfer shuttle",
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Lusaka",
    "shortDescription": "Chauffeured car hire and transfer service operating within and beyond Lusaka, offering convenient transportation supported by local knowledge.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 367,
    "id": "top-389-pavel",
    "name": "Pavel",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [],
    "verificationNote": "Service verification pending (individual resident listing does not adequately establish specific tourism or shuttle services)",
    "shortDescription": "Individual travel and local-guiding listing featuring Pavel Suba, a Czech-born resident of Zambia who shares travel experiences and local perspectives. Flagged for verification of its actual tourism services.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 368,
    "id": "top-391-zambia-livingstone",
    "name": "Zambia Livingston",
    "categoryLabel": "Cultural Tours",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [],
    "location": "Livingstone",
    "verificationNote": "Identity & service verification pending (no further service description supplied)",
    "shortDescription": "Tourism listing associated with Zambia and Livingstone, categorized under cultural tours. No further description was supplied. Flagged for identity and service verification before publication.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 369,
    "id": "top-393-mufilika-tours-and-safaris",
    "name": "Mufilika Tours And Safaris",
    "categoryLabel": "Eco Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [],
    "verificationNote": "Service verification & independent service-quality review pending (no further eco-tourism service details supplied)",
    "shortDescription": "Tour and safari operator listed under eco-tourism. No further service details were supplied. Flagged for verification before publishing a detailed description.",
    "imageUrl": "",
    "galleryImages": [],
    "rating": 1,
    "reviewCount": 2
  },
  {
    "rank": 370,
    "id": "top-394-am-transfers-and-tours",
    "name": "AM TRANSFERS & TOURS",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Tour and transport provider offering airport transfers, comfortable transportation, game drives, white rhino experiences, Victoria Falls and museum tours, Chobe day trips, Livingstone tours, wildlife walks, fishing trips, village tours and bicycle trail activities.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ],
    "location": "Livingstone & Victoria Falls"
  },
  {
    "rank": 371,
    "id": "top-395-across-africa-tours-llc",
    "name": "Across Africa Tours LLC",
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Budget-friendly"
    ],
    "shortDescription": "Travel company specializing in tour packages and safari experiences across Africa and the Middle East, with options ranging from budget to luxury travel.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ]
  },
  {
    "rank": 372,
    "id": "top-396-chachikulu-adventures",
    "name": "Chachikulu Adventures",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Tour operator offering customized trips and visitor experiences across Zambia.",
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg"
    ]
  },
  {
    "rank": 373,
    "id": "top-399-african-view-tours-and-safaris-ltd",
    "name": "African View Tours And Safaris Ltd.",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [],
    "verificationNote": "Service verification pending (no further service description supplied)",
    "shortDescription": "Safari and tour operator listed in Zambia. No further description was supplied. Flagged for verification before publishing additional service details.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 374,
    "id": "top-400-zam-tours-yabwino",
    "name": "Zam Tours Yabwino",
    "categoryLabel": "Food Tours",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Tour operator promoting travel experiences across Zambia, combining scenic destinations and natural landscapes with cultural discovery and local adventures.",
    "imageUrl": "/src/assets/images/zambia_traditional_cooking_class_1796160413608.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_traditional_cooking_class_1796160413608.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ],
    "verificationNote": "Category verification pending (Food Tours not specifically established in supplied descriptions)"
  },
  {
    "rank": 375,
    "id": "top-401-guided-walking-tours-and-safaris",
    "name": "GUIDED WALKING TOURS & SAFARIS",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Lusaka",
    "shortDescription": "Guided Lusaka walking tours exploring major attractions, local markets, green spaces, cultural landmarks, history and everyday city life.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
      "/src/assets/images/new_soweto_market_lusaka_1796149131676.jpg"
    ]
  },
  {
    "rank": 376,
    "id": "top-402-kalahari-tours",
    "name": "Kalahari Tours",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Boat Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Budget-friendly"
    ],
    "shortDescription": "Tour operator specializing in affordable guided tours and safari experiences in Chobe National Park.",
    "imageUrl": "/src/assets/images/lower_zambezi_canoe_safari_1796159180189.jpg",
    "galleryImages": [
      "/src/assets/images/lower_zambezi_canoe_safari_1796159180189.jpg",
      "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg"
    ]
  },
  {
    "rank": 377,
    "id": "top-404-geo-tour-africa",
    "name": "Geo Tour Africa",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls region",
    "shortDescription": "Regional tourism provider offering airport and inter-hotel transfers, Victoria Falls activities and wildlife safaris across Zambia, Zimbabwe and Botswana.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 378,
    "id": "top-405-amangalo-com",
    "name": "Amangalo.com",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Historical Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Lusaka",
    "verificationNote": "Category verification pending (city tour of Lusaka, Kabwata Cultural Village & Chilenje vs Safaris)",
    "shortDescription": "City-tour experience in Lusaka introducing visitors to local culture and history, with possible stops including Kabwata Cultural Village and Chilenje.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 379,
    "id": "top-406-natwende-tours-and-travel",
    "name": "Natwende Tours and Travel",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Boat Tours & Water Sports",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Travel company offering safari experiences, cruises, adventure activities, airport pickups and drop-offs, and tour-guiding services in Zambia.",
    "imageUrl": "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
    "galleryImages": [
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 380,
    "id": "top-407-dens-safaris",
    "name": "Dens Safaris",
    "rating": 3,
    "reviewCount": 2,
    "categoryLabel": "Boat Rentals",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Budget-friendly",
      "Couples",
      "Solo travellers"
    ],
    "location": "Kafue, Lower Zambezi, South Luangwa & Victoria Falls",
    "verificationNote": "Category verification pending (description primarily identifies safari and tour services rather than Boat Rentals)",
    "shortDescription": "Safari operator offering budget-conscious journeys to destinations including Kafue National Park, Lower Zambezi, South Luangwa and Victoria Falls, alongside day trips to Chobe National Park.",
    "imageUrl": "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
    "galleryImages": [
      "/src/assets/images/camp_south_luangwa_1795960068206.jpg",
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg"
    ]
  },
  {
    "rank": 381,
    "id": "top-408-exodia-travel-and-tours",
    "name": "Exodia Travel & Tours",
    "categoryLabel": "Canyoning & Rappelling Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Large groups",
      "Couples",
      "Solo travellers"
    ],
    "verificationNote": "Category verification pending (supplied description does not establish canyoning or rappelling services)",
    "shortDescription": "Travel company organizing local and regional trips, adventure experiences and group travel.",
    "imageUrl": "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg"
    ]
  },
  {
    "rank": 382,
    "id": "top-409-sev7ens",
    "name": "Sev7ens",
    "rating": 5,
    "reviewCount": 3,
    "categoryLabel": "Multi-day Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "South Luangwa, North Luangwa & Victoria Falls",
    "shortDescription": "Travel and safari provider offering journeys across Zambia, including South Luangwa, North Luangwa and Victoria Falls.",
    "imageUrl": "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 383,
    "id": "top-410-african-vacations",
    "name": "African Vacations",
    "categoryLabel": "Bar, Club & Pub Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "verificationNote": "Category verification pending (description does not establish bar, club or pub tours)",
    "shortDescription": "Tourism provider offering tours and activities in Livingstone, a destination known for Victoria Falls, natural attractions and cultural heritage.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 384,
    "id": "top-411-nakambala-tours",
    "name": "Nakambala Tours",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Tour operator offering experiences across Zambia, including Zambezi activities, national park safaris, birdwatching and walking safaris.",
    "imageUrl": "/src/assets/images/lower_zambezi_canoe_safari_1796159180189.jpg",
    "galleryImages": [
      "/src/assets/images/lower_zambezi_canoe_safari_1796159180189.jpg",
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg"
    ]
  },
  {
    "rank": 385,
    "id": "top-412-intondolo-impalila-travel-zambia",
    "name": "Intondolo Impalila Travel Zambia",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone / Victoria Falls region",
    "shortDescription": "Travel and tourism provider based around Livingstone and Victoria Falls, offering a range of tours and travel services.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 386,
    "id": "top-413-obrian-tours-and-safaris",
    "name": "obrian tours and safaris",
    "rating": 1,
    "reviewCount": 1,
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Boat Tours & Water Sports",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "verificationNote": "Category verification pending (river-based and land-based tourism activities extend beyond Taxis & Shuttles)",
    "shortDescription": "Livingstone-based tour operator specializing in customized river-based and land-based tourism activities.",
    "imageUrl": "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
    "galleryImages": [
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
      "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg"
    ]
  },
  {
    "rank": 387,
    "id": "top-414-camp-serenity",
    "name": "CAMP SERENITY",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Outdoor Activities",
      "Nature & Parks",
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Large groups",
      "Couples"
    ],
    "location": "Victoria Falls region",
    "verificationNote": "Category verification pending (camping, tent hire, game viewing, fishing & village tours extend beyond Taxis & Shuttles)",
    "shortDescription": "Camping and outdoor recreation provider offering camping facilities, tent and equipment hire, game viewing, fishing, village tours and Victoria Falls excursions.",
    "imageUrl": "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg",
    "galleryImages": [
      "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg",
      "/src/assets/images/upper_zambezi_tiger_fishing_1796160573406.jpg"
    ]
  },
  {
    "rank": 388,
    "id": "top-415-kuchalo-safaris",
    "name": "Kuchalo safaris",
    "categoryLabel": "Helicopter Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "verificationNote": "Category verification pending (Helicopter Tours)",
    "shortDescription": "Locally owned tour company based in Livingstone, Zambia, offering safari and tourism experiences around Victoria Falls and the surrounding region.",
    "imageUrl": "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
    "galleryImages": [
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg"
    ]
  },
  {
    "rank": 389,
    "id": "top-416-kataz-tours",
    "name": "KATAZ TOURS",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based tour company offering airport transfers, guided tours and safari experiences across Southern and Eastern Africa.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 390,
    "id": "top-417-charles-tours-and-safaris",
    "name": "Charles Tours & Safaris",
    "categoryLabel": "Helicopter Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [],
    "verificationNote": "Service verification & helicopter-tour category confirmation pending (no service description supplied)",
    "shortDescription": "Tour and safari listing in Zambia. No further service description was supplied. Flagged for verification before publishing detailed service information or confirming the helicopter-tour category.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 391,
    "id": "top-418-skytrack-travel-and-tours",
    "name": "Skytrack travel and tours",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [],
    "verificationNote": "Service verification pending (no further service description supplied)",
    "shortDescription": "Travel and safari provider listed in Zambia. No further service description was supplied. Flagged for verification before publishing additional details.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 392,
    "id": "top-419-african-impact-livingstone",
    "name": "African Impact - Livingstone",
    "categoryLabel": "Cultural Tours",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Outdoor Activities",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Solo travellers",
      "Large groups"
    ],
    "location": "Livingstone",
    "shortDescription": "Organization offering volunteer and internship experiences focused on community development, wildlife and international participant engagement in Livingstone.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 393,
    "id": "top-420-chalwe-chibu",
    "name": "Chalwe chibu",
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [],
    "verificationNote": "Operator identity & tourism service verification pending (listing describes general passenger transportation)",
    "shortDescription": "Individual transport service provider offering passenger transportation with an emphasis on reliable and safe service. Flagged for verification of the operator's identity and tourism-related services.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 394,
    "id": "top-421-kondo-safaris",
    "name": "Kondo Safaris",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Historical Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Safari operator offering personalized boutique safaris, city and village tours, cultural and heritage experiences, and transfer services across Zambia.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 395,
    "id": "top-422-arise-and-explore-safaris",
    "name": "Arise and Explore Safaris",
    "rating": 5,
    "reviewCount": 6,
    "categoryLabel": "Adrenaline & Extreme Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Safari and adventure operator offering wildlife and wilderness experiences in selected African game reserves and national parks.",
    "imageUrl": "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg"
    ]
  },
  {
    "rank": 396,
    "id": "top-423-blessed-adventures",
    "name": "Blessed Adventures",
    "categoryLabel": "Adrenaline & Extreme Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Outdoor Activities",
      "Boat Tours & Water Sports",
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "shortDescription": "Adventure and tour booking provider facilitating activities around the Zambezi region, including sunset cruises, bungee jumping, wildlife experiences and game drives.",
    "imageUrl": "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg"
    ]
  },
  {
    "rank": 397,
    "id": "top-424-oscon-safaris-and-tours",
    "name": "Oscon Safaris and Tours",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls region",
    "shortDescription": "Tour and transport provider offering airport and inter-hotel transfers, Victoria Falls adventures and wildlife safari experiences.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 398,
    "id": "top-425-ikozo-travel-and-tours-limited",
    "name": "IKOZO TRAVEL & TOURS LIMITED",
    "rating": 5,
    "reviewCount": 5,
    "categoryLabel": "Canyoning & Rappelling Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Category verification pending (supplied description does not specifically establish canyoning or rappelling services)",
    "shortDescription": "Travel and tour company focused on organizing memorable tourism experiences and customized travel adventures.",
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 399,
    "id": "top-426-opatrip-com-us-llc-local-tours-in-zambia",
    "name": "Opatrip.com US LLC – Local Tours in Zambia",
    "categoryLabel": "Day Trips",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Local cultural cooking experience introducing visitors to nshima, a traditional Zambian staple, through hands-on food preparation and local culinary learning.",
    "imageUrl": "/src/assets/images/zambia_traditional_cooking_class_1796160413608.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_traditional_cooking_class_1796160413608.jpg"
    ]
  },
  {
    "rank": 400,
    "id": "top-427-our-safaris",
    "name": "Our Safaris",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Destination management operator focused on community-based and environmentally conscious tourism, with experiences connecting visitors to local culture and communities.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 401,
    "id": "top-428-funk-adventures-and-tours",
    "name": "FUNK ADVENTURES AND TOURS",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Coffee & Tea Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Category verification pending (Coffee & Tea Tours)",
    "shortDescription": "Adventure and safari operator offering wildlife tours and outdoor experiences across Zambia.",
    "imageUrl": "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg"
    ]
  },
  {
    "rank": 402,
    "id": "top-432-victoria-falls-mudo-tours-and-travel-logistics",
    "name": "Victoria Falls Mudo Tours and Travel Logistics",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Waterfalls"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls",
    "shortDescription": "Tour and travel logistics provider founded by tour operator Mudonsa, offering transfers, safaris and guided visitor experiences around Victoria Falls.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 403,
    "id": "top-434-antioch-lodge-tours-and-safaris",
    "name": "Antioch Lodge, Tours & Safaris",
    "categoryLabel": "Multi-day Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Choma, Zambia",
    "shortDescription": "Accommodation provider and local tour operator based in Choma, Zambia, offering customized tour packages, airport transfers and inter-hotel shuttles.",
    "imageUrl": "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg",
    "galleryImages": [
      "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg"
    ]
  },
  {
    "rank": 404,
    "id": "top-435-clever-zulu",
    "name": "Clever Zulu",
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Lusaka",
    "shortDescription": "Local transport and tour service promoting Lusaka city experiences and opportunities to discover local lifestyle and everyday culture.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 405,
    "id": "top-437-simoonga-thandizani-trust-school",
    "name": "Simoonga Thandizani Trust School",
    "categoryLabel": "Food Tours",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Large groups",
      "Solo travellers"
    ],
    "verificationNote": "Category verification pending (description primarily identifies a community and cultural experience rather than Food Tours)",
    "shortDescription": "Community-based village experience associated with Simoonga Thandizani Trust School, offering visitors an opportunity to learn about traditional village life.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 406,
    "id": "top-438-kanaga-africa-tours",
    "name": "Kanaga Africa Tours",
    "rating": 5,
    "reviewCount": 3,
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Italian tour operator offering sustainable tourism experiences across African countries, with more than ten years of experience in the continent's tourism sector.",
    "imageUrl": "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg",
    "galleryImages": [
      "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg"
    ]
  },
  {
    "rank": 407,
    "id": "top-439-bantu-pathfinders",
    "name": "Bantu Pathfinders",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [],
    "verificationNote": "Service verification pending (no further service description supplied)",
    "shortDescription": "Safari and travel listing in Zambia. No further description was supplied. Flagged for verification before publishing additional service details.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 408,
    "id": "top-441-lontia-s-travel-and-tours",
    "name": "Lontia S Travel & Tours",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based travel provider offering safari adventures, guided tours, accommodation bookings and transportation services.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ],
    "verificationNote": "Category scope verification pending (offers safari adventures, guided tours & accommodation bookings alongside transport)"
  },
  {
    "rank": 409,
    "id": "top-442-thabo-africa-safaris",
    "name": "Thabo Africa Safaris",
    "categoryLabel": "River Rafting & Tubing",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Boat Tours & Water Sports",
      "Outdoor Activities",
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based safari and adventure operator offering white-water rafting, bungee jumping, Chobe day trips, overnight excursions and other tourism activities.",
    "imageUrl": "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg",
      "/src/assets/images/zambezi_kayak_rapids_adventure_1796159182188.jpg"
    ]
  },
  {
    "rank": 410,
    "id": "top-444-ani-and-mad-holidays-ltd",
    "name": "Ani & Mad Holidays Ltd",
    "categoryLabel": "Hiking & Camping Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Boat Tours & Water Sports",
      "Waterfalls"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based holiday and tour provider offering Victoria Falls guided tours, game drives, sunset cruises, adventure activities, white-water rafting and cultural village visits.",
    "imageUrl": "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
    "galleryImages": [
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg"
    ]
  },
  {
    "rank": 411,
    "id": "top-445-victoria-falls-photo-shoots",
    "name": "Victoria Falls Photo Shoots",
    "categoryLabel": "Photography Tours",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Waterfalls",
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls",
    "shortDescription": "Photography service offering professional photo sessions against the backdrop of Victoria Falls, helping visitors capture high-quality travel memories.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 412,
    "id": "top-446-ruki-travel-and-tours",
    "name": "Ruki Travel & Tours",
    "categoryLabel": "Helicopter Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [],
    "verificationNote": "Service verification & helicopter-tour category confirmation pending (also listed as Ruki Travel Tour; no further description supplied)",
    "shortDescription": "Travel and tour operator listing in Zambia. No further description was supplied. Flagged for verification before publishing additional service details or confirming the helicopter-tour category.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 413,
    "id": "top-447-the-nkhosi-livingstone",
    "name": "The Nkhosi Livingstone",
    "rating": 4,
    "reviewCount": 1,
    "categoryLabel": "River Rafting & Tubing",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "verificationNote": "Category verification pending (supplied description does not specifically establish rafting services)",
    "shortDescription": "Livingstone-based tourism provider focused on personalized visitor experiences and building strong relationships with travellers.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ]
  },
  {
    "rank": 414,
    "id": "top-448-go-travel-safari-and-tours",
    "name": "Go Travel Safari And Tours",
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Safari holiday provider offering wildlife experiences in Zambia's major natural areas, including game drives, walking safaris, Zambezi River safaris and cultural visits.",
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg"
    ]
  },
  {
    "rank": 415,
    "id": "top-449-moono-safaris",
    "name": "Moono Safaris",
    "rating": 4,
    "reviewCount": 4,
    "categoryLabel": "Day Trips",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Waterfalls"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone / Victoria Falls region",
    "shortDescription": "Livingstone-based tourism provider offering visitor activities and hospitality experiences in the Victoria Falls region.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 416,
    "id": "top-450-falcon-safaris",
    "name": "Falcon Safaris",
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Safari and travel operator promoting African wildlife and nature experiences across notable destinations and wilderness areas.",
    "imageUrl": "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
    "galleryImages": [
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg"
    ]
  },
  {
    "rank": 417,
    "id": "top-451-the-crest-lodge",
    "name": "The Crest Lodge",
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Couples",
      "Solo travellers"
    ],
    "verificationNote": "Category verification pending (business name suggests accommodation vs Private Tours)",
    "shortDescription": "Tourism provider offering family-oriented travel experiences and organized activities for visitors exploring Zambia.",
    "imageUrl": "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg",
    "galleryImages": [
      "/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg"
    ]
  },
  {
    "rank": 418,
    "id": "top-452-the-personal-touch-safaris",
    "name": "The Personal Touch Safaris",
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [],
    "verificationNote": "Service verification pending (no description supplied)",
    "shortDescription": "Private safari and tour listing in Zambia. No description was supplied. Flagged for verification before adding further service details.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 419,
    "id": "top-453-grandstead-zambian-experience",
    "name": "Grandstead Zambian Experience",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Grandstead Enterprise Car Hire & Tour Services is a concierge and tour services company offering vehicle rentals for different travel needs, alongside tour-related services.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 420,
    "id": "top-454-africana-tours-and-transfers",
    "name": "Africana tours and transfers",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Waterfalls"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls & Livingstone",
    "shortDescription": "Tour and transfer provider offering Chobe day trips from Victoria Falls and Livingstone, Victoria Falls tours and village visits in Monde.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 421,
    "id": "top-455-kwa-kizera",
    "name": "Kwa Kizera",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Couples",
      "Solo travellers"
    ],
    "verificationNote": "Category verification pending (furnished and serviced accommodation vs Taxis & Shuttles)",
    "shortDescription": "Accommodation and hospitality provider offering furnished and serviced homes with kitchen facilities, Wi-Fi and furnished bedrooms.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 422,
    "id": "top-458-tourwithgrace",
    "name": "TourWithGrace",
    "categoryLabel": "Hiking & Camping Tours",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Lusaka",
    "verificationNote": "Category verification pending (local activities, food & cultural interaction vs Hiking & Camping Tours)",
    "shortDescription": "Lusaka-based local guide offering visitors opportunities to experience everyday Zambian life through local activities, food experiences and cultural interaction.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
      "/src/assets/images/zambia_traditional_cooking_class_1796160413608.jpg"
    ]
  },
  {
    "rank": 423,
    "id": "top-460-zambezi-etosha-tours",
    "name": "Zambezi Etosha Tours",
    "rating": 3,
    "reviewCount": 2,
    "categoryLabel": "Cultural Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Geographic location verification pending (Namibia-based operator covering Southern Africa)",
    "shortDescription": "Namibia-based tour operator offering safari and travel experiences across Southern Africa.",
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 424,
    "id": "top-462-africa-rainbow-safaris",
    "name": "Africa Rainbow Safaris",
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based safari operator offering tours, day safaris and mobile safaris. The supplied description identifies its associated guide as a professional game ranger.",
    "imageUrl": "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg"
    ]
  },
  {
    "rank": 425,
    "id": "top-463-fallsberry-bike-tours",
    "name": "Fallsberry Bike Tours",
    "categoryLabel": "Bike Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based cycling provider offering guided and unguided bicycle safaris, alongside other local tourism activities.",
    "imageUrl": "/src/assets/images/livingstone_bicycle_safari_tour_1796158229444.jpg",
    "galleryImages": [
      "/src/assets/images/livingstone_bicycle_safari_tour_1796158229444.jpg"
    ]
  },
  {
    "rank": 426,
    "id": "top-464-ukhozi-sky-travel-and-tours",
    "name": "Ukhozi Sky Travel and Tours",
    "categoryLabel": "Canyoning & Rappelling Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Large groups"
    ],
    "location": "Livingstone",
    "verificationNote": "Category verification pending (Canyoning & Rappelling Tours not specifically identified in description)",
    "shortDescription": "Livingstone-based travel and tour provider offering local adventure activities and experiences around the Zambezi region.",
    "imageUrl": "/src/assets/images/adventure_gorge_swing_1796082565303.jpg",
    "galleryImages": [
      "/src/assets/images/adventure_gorge_swing_1796082565303.jpg"
    ]
  },
  {
    "rank": 427,
    "id": "top-465-zambezi-marvel-travel-and-tours",
    "name": "Zambezi Marvel Travel and Tours",
    "categoryLabel": "Bar, Club & Pub Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Boat Tours & Water Sports",
      "Waterfalls"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls & Zambezi River",
    "verificationNote": "Category verification pending (Falls tours, sunset cruises, rafting & safaris vs Bar, Club & Pub Tours)",
    "shortDescription": "Tour operator offering Victoria Falls and Zambezi River experiences, including guided Falls tours, sunset cruises, white-water rafting and safari adventures.",
    "imageUrl": "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
    "galleryImages": [
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
      "/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg"
    ]
  },
  {
    "rank": 428,
    "id": "top-466-beyond-africa-safaris-victoria-falls-zambia",
    "name": "Beyond Africa Safaris - Victoria Falls, Zambia",
    "categoryLabel": "River Rafting & Tubing",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls, Zambia",
    "verificationNote": "Category verification pending (wider accommodation, day tours, transfers & safaris vs River Rafting & Tubing)",
    "shortDescription": "Victoria Falls-based tourism provider offering accommodation, day tours, adventure activities, transfers, safaris and multi-day tour packages.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 429,
    "id": "top-467-takas-taxi-and-tours",
    "name": "Takas Taxi and Tours",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Adrenaline & Extreme Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Budget-friendly"
    ],
    "location": "Livingstone",
    "verificationNote": "Category verification pending (safari and holiday arrangements vs Adrenaline & Extreme Tours)",
    "shortDescription": "Livingstone-based tour operator organizing safari and holiday experiences for visitors, with an emphasis on comfortable and affordable travel arrangements.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 430,
    "id": "top-468-pure-adventure",
    "name": "Pure Adventure",
    "rating": 5,
    "reviewCount": 1,
    "categoryLabel": "Helicopter Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Category verification pending (Helicopter Tours not specifically confirmed in description)",
    "shortDescription": "Travel agency offering tourism services and adventure experiences for visitors exploring Africa.",
    "imageUrl": "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg"
    ]
  },
  {
    "rank": 431,
    "id": "top-469-wildbeestoursandsafars",
    "name": "wildbeestoursandsafars",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Waterfalls",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls region",
    "verificationNote": "Category verification pending (Victoria Falls visits, game drives, rhino walks, Chobe & village tours vs Taxis & Shuttles)",
    "shortDescription": "Tour provider offering Victoria Falls visits, baobab tree experiences, game drives, rhino walks, Chobe day trips and village tours.",
    "imageUrl": "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
    "galleryImages": [
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 432,
    "id": "top-472-trailedtracks",
    "name": "TrailedTracks",
    "categoryLabel": "Cultural Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Waterfalls"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Couples",
      "Solo travellers"
    ],
    "location": "Livingstone & Victoria Falls",
    "shortDescription": "Provider of executive and family tours led by experienced guides around Livingstone and Victoria Falls, offering guided local adventures.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 433,
    "id": "top-473-mark-mwape-tembo",
    "name": "Mark Mwape Tembo",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Historical Sites"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Solo travellers",
      "Families with children"
    ],
    "shortDescription": "Eco-sensitive local guide offering tours focused on Zambian culture, history and heritage, with an emphasis on attentive and personalized visitor experiences.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 434,
    "id": "top-474-cultural-vibes-travel-and-tours",
    "name": "Cultural Vibes Travel & Tours",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Geographic coverage verification pending (description covers Zimbabwe, Botswana, Namibia & South Africa; verify Zambia service coverage)",
    "shortDescription": "Tour provider offering cultural travel experiences across Zimbabwe, Botswana, Namibia and South Africa.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 435,
    "id": "top-475-clima-travel-and-tours",
    "name": "Clima Travel and Tours",
    "rating": 3,
    "reviewCount": 9,
    "categoryLabel": "Adrenaline & Extreme Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based tour operator providing travel services across Zambia, Zimbabwe, Botswana, South Africa, Namibia, Angola, Malawi and Mozambique.",
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 436,
    "id": "top-476-maxmas-travel-and-tours",
    "name": "Maxmas Travel & Tours",
    "categoryLabel": "Canyoning & Rappelling Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "verificationNote": "Category verification pending (Canyoning & Rappelling Tours not confirmed in description)",
    "shortDescription": "Travel and tour company focused on customized holiday packages and personalized travel experiences.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ]
  },
  {
    "rank": 437,
    "id": "top-477-bloodstone-travel-agency",
    "name": "Bloodstone Travel Agency",
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Boat Tours & Water Sports"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Large groups",
      "Families with children"
    ],
    "shortDescription": "Travel agency offering luxury safaris, group adventures and cruise experiences with personalized travel arrangements.",
    "imageUrl": "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
    "galleryImages": [
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg"
    ]
  },
  {
    "rank": 438,
    "id": "top-478-kendricks-transport-and-tours",
    "name": "Kendricks Transport And Tours",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Transport and tour provider offering transportation services alongside organized visitor tours, with an emphasis on reliable and comfortable travel.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 439,
    "id": "top-480-livingstone-airport-transfers-and-shuttles",
    "name": "LIVINGSTONE AIRPORT TRANSFERS AND SHUTTLES",
    "categoryLabel": "Adrenaline & Extreme Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "verificationNote": "Category verification pending (airport transfer service vs Adrenaline & Extreme Tours)",
    "shortDescription": "Airport transfer service offering transportation from Harry Mwanga Nkumbula International Airport (LVI) to visitors' chosen destinations.",
    "imageUrl": "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 440,
    "id": "top-481-africa-homeland-mobile-safaris",
    "name": "Africa Homeland Mobile SAfaris",
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Boat Tours & Water Sports"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Tour operator offering a full-day Chobe National Park experience combining a wildlife game drive and boat cruise, with opportunities to view the park's elephant population.",
    "imageUrl": "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg",
    "galleryImages": [
      "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg",
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg"
    ]
  },
  {
    "rank": 441,
    "id": "top-483-letro-travel-and-tours",
    "name": "Letro Travel & Tours",
    "categoryLabel": "Walking Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Tour provider focused on tourism, wildlife, nature and Zambian culture, with an emphasis on safe and enjoyable visitor experiences.",
    "imageUrl": "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
    "galleryImages": [
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg",
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg"
    ]
  },
  {
    "rank": 442,
    "id": "top-484-amanda-safari-and-tours",
    "name": "Amanda safari and tours",
    "categoryLabel": "River Rafting & Tubing",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Boat Tours & Water Sports",
      "Waterfalls"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "verificationNote": "Category verification pending (sunset cruises, game drives & Victoria Falls tours vs River Rafting & Tubing)",
    "shortDescription": "Livingstone-based tour operator arranging visitor experiences, including sunset cruises, game drives and Victoria Falls tours.",
    "imageUrl": "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
    "galleryImages": [
      "/src/assets/images/activity_sunset_cruise_1795960069891.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 443,
    "id": "top-485-rhino-safari-walk",
    "name": "Rhino Safari Walk",
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Outdoor Activities",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [],
    "verificationNote": "Service verification pending (no further description supplied) · Check relationship with Rhino Safari Walk -Livingstone",
    "shortDescription": "Tourism listing for a rhino safari walking experience. No further description was supplied. Flagged for verification and relationship check against Rhino Safari Walk -Livingstone.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 444,
    "id": "top-486-rhino-safari-walk-livingstone",
    "name": "Rhino Safari Walk -Livingstone",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Waterfalls"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based safari provider offering rhino safari walks, game drives, Livingstone Island and Devil's Pool experiences, airport transfers and guided tours of Victoria Falls on both the Zambian and Zimbabwean sides.",
    "imageUrl": "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg",
    "galleryImages": [
      "/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg"
    ]
  },
  {
    "rank": 445,
    "id": "top-491-the-wild-escape-tours-zambia",
    "name": "The Wild Escape Tours Zambia",
    "categoryLabel": "Air Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [],
    "verificationNote": "Service verification & air-tour confirmation pending (no further description supplied)",
    "shortDescription": "Tour and travel listing in Zambia. No further description was supplied. Flagged for verification before publishing additional services or confirming air-tour operations.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 446,
    "id": "top-492-bbalandau-tours-and-safaris",
    "name": "Bbalandau Tours and Safaris",
    "categoryLabel": "Private Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Waterfalls"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Tour and safari operator offering travel experiences in Livingstone, the home of Victoria Falls.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 447,
    "id": "top-496-chilufya",
    "name": "Chilufya",
    "categoryLabel": "Adrenaline & Extreme Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [],
    "location": "Livingstone",
    "verificationNote": "Identity & service verification pending (does not identify specific activities or full business identity)",
    "shortDescription": "Livingstone-based individual tour operator offering friendly and flexible visitor services. Flagged for verification because specific activities and full business identity are not established.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 448,
    "id": "top-498-jay",
    "name": "Jay",
    "categoryLabel": "Wine Tours & Tastings",
    "headerCategories": [
      "Attractions",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [],
    "verificationNote": "Identity & category verification pending (does not establish operator identity or confirm wine-tour services)",
    "shortDescription": "Listing promoting cultural experiences and refined Southern African travel and lifestyle experiences. Flagged for verification of operator identity and wine-tour services.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 449,
    "id": "top-501-vivante-livingstone-luxury-travel-and-tours",
    "name": "Vivante Livingstone Luxury Travel And Tours",
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Boat Tours & Water Sports",
      "Waterfalls"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Livingstone-based luxury travel provider offering safaris, Victoria Falls tours, cruises, game drives and tailor-made African travel experiences.",
    "imageUrl": "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
    "galleryImages": [
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 450,
    "id": "top-502-mkt-tours-and-safaris",
    "name": "MKT TOURS AND SAFARIS",
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Museums & Heritage"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Museums",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Lusaka & Livingstone",
    "shortDescription": "Tour operator offering visits to national parks, museums and tourist attractions in Lusaka, Livingstone and other parts of Zambia.",
    "imageUrl": "/src/assets/images/city_lusaka_skyline_1796082567129.jpg",
    "galleryImages": [
      "/src/assets/images/city_lusaka_skyline_1796082567129.jpg"
    ]
  },
  {
    "rank": 451,
    "id": "top-503-lookout-travel-and-tours",
    "name": "Lookout Travel And Tours",
    "categoryLabel": "Day Trips",
    "headerCategories": [
      "Attractions",
      "Waterfalls & Geologic",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Waterfalls",
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls (Zambian side)",
    "shortDescription": "Tour operator offering guided visits to Victoria Falls on the Zambian side, with flexible and visitor-focused sightseeing experiences.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 452,
    "id": "top-505-walt-africa",
    "name": "Walt Africa",
    "categoryLabel": "Cultural Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Tour and safari operator established in 2001, offering ground handling, meet-and-assist services, transfers, tours and activity bookings through a network of guides.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 453,
    "id": "top-506-zambezi-working-donkey-project",
    "name": "Zambezi Working Donkey Project",
    "categoryLabel": "Walking Tours",
    "headerCategories": [
      "Attractions",
      "Nature & Parks",
      "Art Galleries & Culture"
    ],
    "attractionTypes": [
      "Farms & Gardens",
      "Outdoor Activities",
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Families with children",
      "Couples",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "shortDescription": "Community and animal-welfare experience offering a guided 1.5-hour walking tour and picnic at a local animal welfare NGO and farm approximately ten minutes from Livingstone. The experience is designed for visitors of different ages and fitness levels.",
    "imageUrl": "/src/assets/images/zambia_organic_farm_gardens_1796149134523.jpg",
    "galleryImages": [
      "/src/assets/images/zambia_organic_farm_gardens_1796149134523.jpg",
      "/src/assets/images/culture_mukuni_village_1795999571898.jpg"
    ]
  },
  {
    "rank": 454,
    "id": "top-511-simvula-tours-and-logistics",
    "name": "Simvula Tours and Logistics",
    "categoryLabel": "Helicopter Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Waterfalls & Geologic"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Waterfalls"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone",
    "verificationNote": "Category verification pending (Helicopter Tours not specifically confirmed in supplied description)",
    "shortDescription": "Livingstone-based tour operator offering guided tours and travel experiences around Victoria Falls and other destinations in Zambia.",
    "imageUrl": "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
    "galleryImages": [
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg",
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg"
    ]
  },
  {
    "rank": 455,
    "id": "top-520-best-kilimanjaro-climb-hike-bike-trek-tanzania-safaris",
    "name": "BEST Kilimanjaro CLIMB | HIKE | BIKE TREK | Tanzania Safaris from Moshi & Arusha",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Outdoor Activities"
    ],
    "isTravellersChoice": false,
    "goodFor": [],
    "verificationNote": "Geographic relevance flagged for verification (promotes Tanzania-based Mount Kilimanjaro, Moshi, Arusha & Zanzibar tours rather than Zambia tourism)",
    "shortDescription": "Tanzania-based tour operator with offices in Tanzania, organizing Mount Kilimanjaro hiking, biking and safari experiences from destinations including Moshi, Arusha and Zanzibar.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 456,
    "id": "top-526-chrisnal-transfers-services",
    "name": "Chrisnal Transfers Services",
    "categoryLabel": "Taxis & Shuttles",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Livingstone & Lusaka",
    "shortDescription": "Livingstone-based transport provider offering airport and hotel pickups, transfers between Lusaka and Livingstone, tour-guide services and vehicle hire within and outside Livingstone.",
    "imageUrl": "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
    "galleryImages": [
      "/src/assets/images/transfer_safari_4x4_1795960068355.jpg",
      "/src/assets/images/zambia_4x4_car_hire_rental_1796159182541.jpg"
    ]
  },
  {
    "rank": 457,
    "id": "top-532-nozyenge-travel-and-tours",
    "name": "Nozyenge Travel And Tours",
    "categoryLabel": "Day Trips",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Budget-friendly"
    ],
    "shortDescription": "Tour operator specializing in organized and customized travel packages designed around clients' budgets and preferences.",
    "imageUrl": "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg",
    "galleryImages": [
      "/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg"
    ]
  },
  {
    "rank": 458,
    "id": "top-534-robbin-hood-tours",
    "name": "Robbin Hood Tours",
    "categoryLabel": "Air Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [],
    "location": "Lusaka",
    "verificationNote": "Business identity, location & air-tour category verification pending (promotional text does not establish specific air-tour services)",
    "shortDescription": "Tour operator listing in Zambia. The supplied source includes general promotional references to Lusaka's attractions, landscapes and nightlife, but does not establish specific air-tour services.",
    "imageUrl": "",
    "galleryImages": []
  },
  {
    "rank": 459,
    "id": "top-536-zamwander-safaris",
    "name": "ZamWander Safaris",
    "categoryLabel": "Safaris",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks",
      "Waterfalls"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "location": "Victoria Falls & National Parks",
    "shortDescription": "Local safari operator offering customized trips to destinations including Victoria Falls and Zambia's national parks, with experiences tailored to visitors' interests.",
    "imageUrl": "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg",
    "galleryImages": [
      "/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg",
      "/src/assets/images/hero_victoria_falls_1795960066850.jpg"
    ]
  },
  {
    "rank": 460,
    "id": "top-539-dumela-african-safaris",
    "name": "Dumela African Safaris",
    "categoryLabel": "4WD, ATV & Off-Road Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure",
      "Nature & Parks"
    ],
    "attractionTypes": [
      "Tours & Transport",
      "Nature & Parks"
    ],
    "isTravellersChoice": false,
    "goodFor": [
      "Couples",
      "Families with children",
      "Solo travellers"
    ],
    "shortDescription": "Safari operator offering itinerary-planning support and guidance to help visitors organize trips around their interests and seasonal wildlife-viewing opportunities.",
    "imageUrl": "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
    "galleryImages": [
      "/src/assets/images/wildlife_leopard_safari_1795999570189.jpg",
      "/src/assets/images/lodge_zambezi_safari_1795960068640.jpg"
    ]
  },
  {
    "rank": 461,
    "id": "top-541-southern-africa-zambia",
    "name": "Southern Africa-zambia",
    "categoryLabel": "Adrenaline & Extreme Tours",
    "headerCategories": [
      "Attractions",
      "Tours & Adventure"
    ],
    "attractionTypes": [
      "Tours & Transport"
    ],
    "isTravellersChoice": false,
    "goodFor": [],
    "verificationNote": "Business identity, location & specific activities pending verification (no additional description supplied)",
    "shortDescription": "Tourism and adventure listing associated with Zambia. No additional description was supplied. Flagged for verification of the business identity, location and specific activities before publishing further details.",
    "imageUrl": "",
    "galleryImages": []
  }
];
// Existing traveller reviews from ZambiaWay source data (no fabricated quotes or identities)
export const ATTRACTIONS_TRAVELLER_REVIEWS: TravellerReviewRecord[] = [
  {
    id: 'rev-vf-1',
    reviewerName: 'Amara Okafor',
    location: 'Abuja, Nigeria',
    rating: 5.0,
    title: 'Awe-inspiring mist and morning rainbows',
    text: 'Having a local guide timed our Knife-Edge Bridge walk perfectly when the morning sun lit double rainbows.',
    extendedText:
      'Having a local guide timed our Knife-Edge Bridge walk perfectly when the morning sun lit double rainbows across the main gorge. Waterproof ponchos and dry camera bags kept our gear protected through the heaviest spray near Danger Point.',
    attractionName: 'Victoria Falls',
    dateWritten: 'October 2026',
  },
  {
    id: 'rev-dp-1',
    reviewerName: 'Sienna & Mateo Cruz',
    location: 'San Diego, USA',
    rating: 5.0,
    title: 'Bucket-list thrill at the edge of the Falls',
    text: 'Felt completely safe with the river guides holding our ankles while peering straight down into the mist.',
    extendedText:
      'Felt completely safe with the river guides holding our ankles while peering straight down into the mist. The twin-engine boat crossing to Livingstone Island and breakfast on the riverbank afterwards made it a highlight of our entire Southern Africa trip.',
    attractionName: "Devil's Pool",
    dateWritten: 'September 2026',
  },
  {
    id: 'rev-wld-1',
    reviewerName: 'Henrik Solberg',
    location: 'Oslo, Norway',
    rating: 5.0,
    title: 'Leopard in a winterthorn tree within 20 minutes',
    text: 'Our guide’s tracking intuition was extraordinary—respectful distance and prime photography angles.',
    extendedText:
      'Our guide’s tracking intuition was extraordinary—respectful distance and prime photography angles during golden hour along the Luangwa river loops, followed by a quiet sundowner stop on a broad sandbank.',
    attractionName: 'South Luangwa National Park',
    dateWritten: 'September 2026',
  },
  {
    id: 'rev-ws-1',
    reviewerName: 'Dr. Martin Keller',
    location: 'Basel, Switzerland',
    rating: 4.9,
    title: 'Sensory immersion you never get inside a vehicle',
    text: 'Hearing elephants snap branches on foot and watching carmine bee-eaters nest in the riverbanks was extraordinary.',
    extendedText:
      'Hearing elephants snap branches on foot and watching carmine bee-eaters nest in the riverbanks was extraordinary. Walking with an armed scout and master naturalist along the Nsefu lagoons brought every spoor and bird call to life.',
    attractionName: 'South Luangwa National Park',
    dateWritten: 'October 2026',
  },
  {
    id: 'rev-mk-1',
    reviewerName: 'Evelyn Mensah',
    location: 'Accra, Ghana',
    rating: 4.8,
    title: 'Warm, respectful, and deeply educational',
    text: 'Learning directly from the village weavers and seeing how community tourism supports the school was inspiring.',
    attractionName: 'Mukuni Village',
    dateWritten: 'October 2026',
  },
  {
    id: 'rev-mus-1',
    reviewerName: 'Arthur Bennett',
    location: 'Bristol, UK',
    rating: 4.5,
    title: 'Rich context for understanding Zambian history',
    text: 'Having a historian bring the ethnography rooms and independence gallery to life made all the difference.',
    attractionName: 'Livingstone Museum',
    dateWritten: 'September 2026',
  },
  {
    id: 'rev-lnp-1',
    reviewerName: 'Rachel Kim',
    location: 'Seattle, USA',
    rating: 4.5,
    title: 'Surprising wildlife escape right outside Lusaka',
    text: 'Saw two white rhinos grazing and a herd of sable antelope during our free morning in town.',
    attractionName: 'Lusaka National Park',
    dateWritten: 'November 2026',
  },
];

// Page 2 Traveller Reviews ("What travelers are saying" — strictly grounded in supplied metadata)
export const PAGE_2_TRAVELLER_REVIEWS: TravellerReviewRecord[] = [
  {
    id: 'p2-rev-1',
    reviewerName: 'BVOHRA75',
    location: 'Brooklyn, NY',
    contributionsCount: 65,
    attractionName: 'Railway Museum',
    title: "A steep entry fee for a museum that's not really looking after",
    dateWritten: 'October 21, 2025',
  },
  {
    id: 'p2-rev-2',
    reviewerName: 'Tulumbe C',
    location: 'Lusaka, Zambia',
    contributionsCount: 32,
    attractionName: 'PaZuri Place',
    title: 'Perfect for family or outdoor work function',
    dateWritten: 'September 5, 2022',
  },
  {
    id: 'p2-rev-3',
    reviewerName: 'Tony W',
    location: 'Dawson Creek, Canada',
    contributionsCount: 34,
    attractionName: 'Cathedral of The Holy Cross Lusaka',
    title: 'Nice grounds',
    dateWritten: 'March 11, 2023',
  },
  {
    id: 'p2-rev-4',
    reviewerName: 'C_and_J_Lewis',
    location: 'Sydney, Australia',
    contributionsCount: 603,
    attractionName: 'Victoria Falls River Safaris',
    title:
      'Fun trip zipping on the river seeing hippos and crocs, including a delicious picnic lunch',
    dateWritten: 'October 11, 2026',
  },
  {
    id: 'p2-rev-5',
    reviewerName: 'Thomas S',
    location: 'Lusaka, Zambia',
    contributionsCount: 24,
    attractionName: 'Dag Hammarskjoeld Memorial',
    title: 'Dag Memorial Visit',
    dateWritten: 'July 3, 2019',
  },
  {
    id: 'p2-rev-6',
    reviewerName: 'Daniel',
    location: 'Milnathort, UK',
    contributionsCount: 25,
    attractionName: 'Lumangwe Falls',
    title: 'Northern Waterfalls Circuit',
    dateWritten: 'November 29, 2022',
  },
  {
    id: 'p2-rev-7',
    reviewerName: 'Nicky Chikwanda',
    contributionsCount: 6,
    attractionName: 'Lake Kashiba',
    title: 'My Trip To Lake Kashiba',
    dateWritten: 'October 21, 2021',
  },
  {
    id: 'p2-rev-8',
    reviewerName: 'Mohnomishe',
    location: 'Stockholm, Sweden',
    contributionsCount: 322,
    attractionName: 'Copperbelt Museum',
    title: 'Museum visit',
    dateWritten: 'April 15, 2022',
  },
  {
    id: 'p2-rev-9',
    reviewerName: 'Noor T',
    location: 'Saudi Arabia',
    contributionsCount: 9,
    attractionName: 'Lake Bangweulu',
    dateWritten: 'June 10, 2025',
  },
  {
    id: 'p2-rev-10',
    reviewerName: 'Denise',
    location: 'Green Bay, WI',
    contributionsCount: 3924,
    attractionName: 'Chilenje House',
    title: 'Great Place of History to Visit',
  },
];

