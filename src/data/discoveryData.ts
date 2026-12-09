import { BookingCategory, CityFilter } from '../types/booking';

export type DiscoveryArtworkKey =
  | 'shiwa-ngandu'
  | 'cathedral-lusaka'
  | 'dag-memorial'
  | 'lake-bangweulu'
  | 'chilenje-house'
  | 'chaminuka-reserve'
  | 'ndola-city'
  | 'kitwe-city'
  | 'kabwe-city'
  | 'solwezi-city';

export type EssentialsFilterId =
  | 'travelers-choice'
  | 'family-friendly'
  | 'hidden-gems'
  | 'museums'
  | 'outdoors'
  | 'arts-theater'
  | 'nightlife';

export interface EssentialCategory {
  id: EssentialsFilterId;
  label: string;
  description: string;
}

export interface DiscoveryItem {
  id: string;
  title: string;
  rating: number;
  reviewCount: number;
  category: string;
  location: string;
  summary: string;
  highlights: string[];
  imageUrl?: string;
  artworkKey?: DiscoveryArtworkKey;
  essentialsTags: EssentialsFilterId[];
  estimatedPrice: number;
  unitLabel: string;
  bookingCategory: BookingCategory;
  isProperty?: boolean;
}

export interface ForumReply {
  id: string;
  author: string;
  date: string;
  text: string;
}

export interface ForumDiscussion {
  id: string;
  title: string;
  author: string;
  repliesCount: number;
  category: string;
  lastActive: string;
  excerpt: string;
  replies: ForumReply[];
}

export interface DestinationHighlight {
  id: string;
  name: string;
  province: string;
  tagline: string;
  description: string;
  topHighlights: string[];
  imageUrl?: string;
  artworkKey?: DiscoveryArtworkKey;
  filterCityMatch?: CityFilter;
}

export interface TravelTipFaq {
  id: string;
  question: string;
  answer: string;
}

export const ESSENTIALS_CATEGORIES: EssentialCategory[] = [
  {
    id: 'travelers-choice',
    label: "Travelers' Choice",
    description: 'Highest-rated Zambian landmarks, camps & river operators.',
  },
  {
    id: 'family-friendly',
    label: 'Family Friendly',
    description: 'Gentle wildlife sanctuaries, lakeside stays & cultural tours.',
  },
  {
    id: 'hidden-gems',
    label: 'Hidden Gems',
    description: 'Remote floodplains, hot springs & historic northern estates.',
  },
  {
    id: 'museums',
    label: 'Museums',
    description: 'Independence heritage sites, memorials & ethnographic halls.',
  },
  {
    id: 'outdoors',
    label: 'Outdoors',
    description: 'Thundering waterfalls, gorges, lakes & walking trails.',
  },
  {
    id: 'arts-theater',
    label: 'Arts & Theater',
    description: 'Woodcarving courtyards, woven crafts & marimba evenings.',
  },
  {
    id: 'nightlife',
    label: 'Nightlife',
    description: 'Sunset river cruises, starlit boma feasts & Lusaka terraces.',
  },
];

// SECTION 3: THINGS TO DO IN ZAMBIA (Exact 12 attractions & supplied metrics)
export const THINGS_TO_DO_ATTRACTIONS: DiscoveryItem[] = [
  {
    id: 'ttd-devils-pool',
    title: "Devil's Pool",
    rating: 4.8,
    reviewCount: 1709,
    category: 'Geologic Formations',
    location: 'Livingstone, Zambia',
    summary:
      'A natural basalt rock infinity pool formed right at the lip of Victoria Falls on Livingstone Island, accessible during the low-water season with specialist river guides.',
    highlights: [
      'Guided twin-engine boat crossing from Zambezi shore',
      'Natural rock ledge overlooking the 108-meter Victoria Falls drop',
      'Includes freshly prepared island breakfast or afternoon high tea',
    ],
    imageUrl: '/src/assets/images/attraction_devils_pool_1796082565000.jpg',
    essentialsTags: ['travelers-choice', 'outdoors'],
    estimatedPrice: 135,
    unitLabel: 'traveler',
    bookingCategory: 'attractions',
  },
  {
    id: 'ttd-mosi-oa-tunya',
    title: 'Mosi-oa-Tunya National Park',
    rating: 4.7,
    reviewCount: 365,
    category: 'National Parks',
    location: 'Livingstone, Zambia',
    summary:
      'UNESCO-listed riverine park enveloping the Zambian side of Victoria Falls alongside an upstream wildlife sanctuary protecting southern white rhinos, elephants, and giraffes.',
    highlights: [
      'Rainforest walking trails to Knife-Edge Bridge & Boiling Pot',
      'Protected white rhino walking & game-drive zone upstream',
      'Panoramic mist rainbows visible throughout the morning',
    ],
    imageUrl: '/src/assets/images/mosi_oa_tunya_white_rhino_1796159179428.jpg',
    essentialsTags: ['travelers-choice', 'family-friendly', 'outdoors'],
    estimatedPrice: 75,
    unitLabel: 'traveler',
    bookingCategory: 'attractions',
  },
  {
    id: 'ttd-south-luangwa',
    title: 'South Luangwa National Park',
    rating: 4.9,
    reviewCount: 93,
    category: 'National Parks, Parks',
    location: 'South Luangwa (Mfuwe), Zambia',
    summary:
      'Acclaimed as the birthplace of the walking safari, this 9,050 sq km wilderness along the meandering Luangwa River shelters leopards, wild dogs, hippos, and seasonal carmine bee-eaters.',
    highlights: [
      'Iconic morning walking safaris with armed scouts',
      'High-density leopard sightings during dusk and night drives',
      'Oxbow lagoons attracting elephant herds year-round',
    ],
    imageUrl: '/src/assets/images/wildlife_leopard_safari_1795999570189.jpg',
    essentialsTags: ['travelers-choice', 'outdoors'],
    estimatedPrice: 145,
    unitLabel: 'traveler',
    bookingCategory: 'wildlife',
  },
  {
    id: 'ttd-mukuni-village',
    title: 'Mukuni Village',
    rating: 4.5,
    reviewCount: 70,
    category: 'Points of Interest & Landmarks',
    location: 'Livingstone, Zambia',
    summary:
      'A living 700-year-old royal Leya village near Victoria Falls where resident guides share traditional homestead architecture, music, basketry, and woodcarving heritage.',
    highlights: [
      'Hosted respectfully by community elders & heritage guides',
      'Authentic Tonga basket weaving and ebony carving crafts',
      'Adjacent Mukuni Curio Market supporting local families',
    ],
    imageUrl: '/src/assets/images/culture_mukuni_village_1795999571898.jpg',
    essentialsTags: ['family-friendly', 'arts-theater'],
    estimatedPrice: 42,
    unitLabel: 'traveler',
    bookingCategory: 'culture',
  },
  {
    id: 'ttd-gorge-swing',
    title: 'Gorge Swing',
    rating: 4.9,
    reviewCount: 28,
    category: 'Points of Interest & Landmarks',
    location: 'Batoka Gorge, Livingstone',
    summary:
      'Leap from the towering basalt rim of Batoka Gorge for a 70-meter freefall transforming into a sweeping pendulum swing 120 meters above the rushing Zambezi River.',
    highlights: [
      'Solo or tandem harness jump over the emerald gorge',
      'Double-redundant safety rigging by certified jump masters',
      'Spectacular canyon views directly downstream of Victoria Falls',
    ],
    imageUrl: '/src/assets/images/adventure_gorge_swing_1796082565303.jpg',
    essentialsTags: ['travelers-choice', 'outdoors'],
    estimatedPrice: 110,
    unitLabel: 'traveler',
    bookingCategory: 'adventure',
  },
  {
    id: 'ttd-shiwa-ngandu',
    title: 'Shiwa Ngandu',
    rating: 4.1,
    reviewCount: 31,
    category: 'Points of Interest & Landmarks',
    location: 'Muchinga Province, Zambia',
    summary:
      'Set beside a serene highland lake in northern Zambia, the historic red-brick English-style manor house built in the 1920s pairs archival estate tours with nearby Kapishya Hot Springs.',
    highlights: [
      'Guided architectural & historical tour of the manor house',
      'Nearby natural thermal pools at Kapishya Hot Springs',
      'Private wildlife sanctuary overlooking Lake Shiwa',
    ],
    imageUrl: '/src/assets/images/shiwa_ngandu_manor_1796089529514.jpg',
    artworkKey: 'shiwa-ngandu',
    essentialsTags: ['hidden-gems', 'museums'],
    estimatedPrice: 95,
    unitLabel: 'traveler',
    bookingCategory: 'culture',
  },
  {
    id: 'ttd-kariba-dam',
    title: 'Kariba Dam',
    rating: 4.1,
    reviewCount: 35,
    category: 'Dams',
    location: 'Siavonga, Zambia',
    summary:
      'One of the world’s largest hydroelectric arch dams spanning the Zambezi River gorge, creating expansive Lake Kariba with scenic viewpoints above Siavonga’s bays.',
    highlights: [
      'Panoramic dam wall & spillway overlook at Siavonga',
      'Boat cruises and houseboat departures across Lake Kariba',
      'Warm hillside resorts overlooking turquoise inlets',
    ],
    imageUrl: '/src/assets/images/attraction_kariba_siavonga_1796082566244.jpg',
    essentialsTags: ['family-friendly', 'outdoors'],
    estimatedPrice: 45,
    unitLabel: 'traveler',
    bookingCategory: 'attractions',
  },
  {
    id: 'ttd-cathedral-holy-cross',
    title: 'Cathedral of the Holy Cross Lusaka',
    rating: 4.4,
    reviewCount: 29,
    category: 'Churches & Cathedrals',
    location: 'Lusaka, Zambia',
    summary:
      'Landmark modernist concrete-arch cathedral atop Ridgeway hill in central Lusaka, celebrated for its soaring parabolic roof, stained-glass sanctuary light, and peaceful gardens.',
    highlights: [
      'Iconic post-independence modernist Zambian architecture',
      'Quiet hillside gardens overlooking central Lusaka',
      'Acclaimed choral services and acoustic sanctuary interior',
    ],
    imageUrl: '/src/assets/images/cathedral_holy_cross_lusaka_1796090965632.jpg',
    artworkKey: 'cathedral-lusaka',
    essentialsTags: ['hidden-gems', 'arts-theater'],
    estimatedPrice: 25,
    unitLabel: 'traveler',
    bookingCategory: 'attractions',
  },
  {
    id: 'ttd-liuwa-plain',
    title: 'Liuwa Plain National Park',
    rating: 4.8,
    reviewCount: 13,
    category: 'National Parks, Nature & Wildlife Areas',
    location: 'Western Province, Zambia',
    summary:
      'Vast, uncrowded seasonal floodplains in Barotseland hosting Africa’s second-largest wildebeest migration, prides of lions, cheetahs, and dramatic cloud-filled horizons.',
    highlights: [
      'Seasonal wildebeest and zebra migration across open plains',
      'Renowned lion clans and prolific wetland birdlife',
      'Remote community-partnered conservation wilderness',
    ],
    imageUrl: '/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg',
    essentialsTags: ['hidden-gems', 'outdoors'],
    estimatedPrice: 210,
    unitLabel: 'traveler',
    bookingCategory: 'wildlife',
  },
  {
    id: 'ttd-dag-hammarskjold',
    title: 'Dag Hammarskjöld Memorial',
    rating: 4.2,
    reviewCount: 26,
    category: 'Monuments & Statues',
    location: 'Ndola, Copperbelt Province',
    summary:
      'Tranquil woodland heritage reserve and UNESCO-tentative memorial museum near Ndola marking the 1961 site honoring UN Secretary-General Dag Hammarskjöld.',
    highlights: [
      'Stone cairn monument surrounded by quiet miombo forest',
      'On-site museum gallery with diplomatic historical exhibits',
      'Guided historical reflection walk 15 km outside Ndola',
    ],
    imageUrl: '/src/assets/images/dag_hammarskjold_memorial_ndola_1796381256086.jpg',
    artworkKey: 'dag-memorial',
    essentialsTags: ['museums', 'hidden-gems'],
    estimatedPrice: 28,
    unitLabel: 'traveler',
    bookingCategory: 'culture',
  },
  {
    id: 'ttd-lake-bangweulu',
    title: 'Lake Bangweulu',
    rating: 4.5,
    reviewCount: 21,
    category: 'Bodies of Water',
    location: 'Samfya, Luapula Province',
    summary:
      'Meaning "Where the water meets the sky," Lake Bangweulu and its vast papyrus wetlands shelter rare shoebill storks, black lechwe antelope, and sandy Samfya beaches.',
    highlights: [
      'Dugout mokoro wetland excursions to spot the elusive shoebill',
      'Endemic herds of black lechwe across the floodplains',
      'Golden lakeside beaches along the Samfya shoreline',
    ],
    imageUrl: '/src/assets/images/bangweulu_wetlands_shoebill_1796146398538.jpg',
    artworkKey: 'lake-bangweulu',
    essentialsTags: ['hidden-gems', 'outdoors', 'family-friendly'],
    estimatedPrice: 85,
    unitLabel: 'traveler',
    bookingCategory: 'attractions',
  },
  {
    id: 'ttd-chilenje-house',
    title: 'Chilenje House',
    rating: 3.9,
    reviewCount: 19,
    category: 'Historic Sites',
    location: 'Lusaka, Zambia',
    summary:
      'National Monument House No. 394 in Chilenje South—former residence of Zambia’s founding President Dr. Kenneth Kaunda from 1960–1962—preserved as an independence heritage museum.',
    highlights: [
      'Original mid-century furnishings & historic independence artifacts',
      'Preserved Land Rover and heritage timeline rooms',
      'Guided storytelling by National Heritage Conservation staff',
    ],
    imageUrl: '/src/assets/images/chilenje_house_lusaka_heritage_1796381273874.jpg',
    artworkKey: 'chilenje-house',
    essentialsTags: ['museums', 'family-friendly'],
    estimatedPrice: 24,
    unitLabel: 'traveler',
    bookingCategory: 'culture',
  },
];

// SECTION 4: TRENDING IN THE FORUMS
export const FORUM_DISCUSSIONS: ForumDiscussion[] = [
  {
    id: 'forum-luangwa-flatdogs',
    title: 'South Luangwa bush camp in combination with Flatdogs',
    author: 'papillonBonn',
    repliesCount: 25,
    category: 'South Luangwa Safaris',
    lastActive: 'Active 2 hours ago',
    excerpt:
      'Planning 7 nights in South Luangwa for September—looking for advice on pairing 4 nights at Flatdogs Camp near Mfuwe Gate with 3 nights at a remote walking bushcamp deeper in the park.',
    replies: [
      {
        id: 'r-1',
        author: 'ZambiaBushLover',
        date: '1 day ago',
        text: 'Flatdogs is a brilliant base for your first 3–4 nights—especially the Jackalberry tents right on the riverbank. Transferring deeper to Chindeni or Bilimungwe gives you two completely different habitats.',
      },
      {
        id: 'r-2',
        author: 'LuangwaGuide99',
        date: '18 hours ago',
        text: 'Definitely schedule at least one morning walking safari and one night drive during the Flatdogs leg, then let the bushcamp team handle your inter-camp road transfer.',
      },
      {
        id: 'r-3',
        author: 'papillonBonn',
        date: '2 hours ago',
        text: 'Thank you both! Splitting 4 nights Flatdogs + 3 nights bushcamp makes logistics from Mfuwe Airport super smooth.',
      },
    ],
  },
  {
    id: 'forum-trip-report-aug',
    title: 'Trip Report August 2026',
    author: 'wildcatzoo',
    repliesCount: 3,
    category: 'Trip Reports',
    lastActive: 'Active yesterday',
    excerpt:
      'Just returned from 12 days across Lusaka, Lower Zambezi, South Luangwa, and Livingstone. Incredible leopard sightings, crisp dry-season mornings, and smooth Proflight connections.',
    replies: [
      {
        id: 'r-4',
        author: 'SafariPlannerUK',
        date: '2 days ago',
        text: 'Wonderful report! How were water levels at Victoria Falls and Devil’s Pool in mid-August?',
      },
      {
        id: 'r-5',
        author: 'wildcatzoo',
        date: '1 day ago',
        text: 'Water levels had dropped just enough by late August that Livingstone Island opened—still plenty of spray on the Main Falls viewpoints too.',
      },
    ],
  },
  {
    id: 'forum-zambia-botswana-may',
    title: 'Zambia or Botswana in May',
    author: 'leslierg',
    repliesCount: 5,
    category: 'Itinerary Planning',
    lastActive: 'Active 3 days ago',
    excerpt:
      'Debating between a May trip focused on Zambia (Livingstone peak falls + South Luangwa emerald-to-dry transition) or crossing to Chobe. Would love insights on May weather and pricing.',
    replies: [
      {
        id: 'r-6',
        author: 'ZambeziExplorer',
        date: '4 days ago',
        text: 'May is peak Victoria Falls water flow ("The Smoke That Thunders" at full power!) plus lush green landscapes in Lower Zambezi and shoulder-season camp rates in Zambia.',
      },
      {
        id: 'r-7',
        author: 'leslierg',
        date: '3 days ago',
        text: 'That sounds ideal—we’ll focus 4 days in Livingstone and 5 days in Lower Zambezi and South Luangwa.',
      },
    ],
  },
];

// SECTION 5A: HIGH-OCTANE (Exact 10 items & supplied metrics)
export const HIGH_OCTANE_COLLECTION: DiscoveryItem[] = [
  {
    id: 'ho-safpar-rafting',
    title: 'Safpar Rafting Company',
    rating: 4.9,
    reviewCount: 1039,
    category: 'River Rafting & Tubing, Adrenaline & Extreme Tours',
    location: 'Livingstone, Zambia',
    summary:
      'Full-day and half-day Class IV–V white-water rafting expeditions down Batoka Gorge below Victoria Falls with seasoned safety kayakers.',
    highlights: ['IRF-certified safety crew', 'Gorge lunch & transfers included', 'Photo & video package option'],
    imageUrl: '/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg',
    essentialsTags: ['travelers-choice', 'outdoors'],
    estimatedPrice: 155,
    unitLabel: 'traveler',
    bookingCategory: 'adventure',
  },
  {
    id: 'ho-bundu-adventures',
    title: 'Bundu Adventures',
    rating: 4.8,
    reviewCount: 382,
    category: 'Kayaking & Canoeing, River Rafting & Tubing',
    location: 'Livingstone, Zambia',
    summary:
      'Intimate small-group Zambezi rafting, inflatable kayaking, and upper-river canoe safaris led by local river specialists.',
    highlights: ['Tandem inflatable kayaks', 'Upper Zambezi canoe trails', 'Hotel pickup in Livingstone'],
    imageUrl: '/src/assets/images/activity_sunset_cruise_1795960069891.jpg',
    essentialsTags: ['outdoors', 'travelers-choice'],
    estimatedPrice: 140,
    unitLabel: 'traveler',
    bookingCategory: 'adventure',
  },
  {
    id: 'ho-lower-zambezi-np',
    title: 'Lower Zambezi National Park',
    rating: 4.6,
    reviewCount: 137,
    category: 'National Parks',
    location: 'Lusaka, Zambia',
    summary:
      'Dramatic escarpment-backed river wilderness famous for canoeing channels past swimming elephants, tiger fishing, and open 4x4 safaris.',
    highlights: ['Guided Zambezi channel canoeing', 'Escarpment wildlife corridors', 'Direct charter access from Lusaka'],
    imageUrl: '/src/assets/images/wildlife_liuwa_lions_1796082565603.jpg',
    essentialsTags: ['outdoors', 'family-friendly'],
    estimatedPrice: 185,
    unitLabel: 'traveler',
    bookingCategory: 'wildlife',
  },
  {
    id: 'ho-mukuni-big-5',
    title: 'Mukuni Big 5 Safaris Limited',
    rating: 4.5,
    reviewCount: 389,
    category: 'Boat Tours, Taxis & Shuttles',
    location: 'Livingstone, Zambia',
    summary:
      'Combined Livingstone river cruises, guided cultural village transfers, and private shuttle logistics across the Victoria Falls region.',
    highlights: ['Private & shared river cruises', 'Airport & hotel shuttles', 'Guided bush walks'],
    imageUrl: '/src/assets/images/transfer_safari_4x4_1795960068355.jpg',
    essentialsTags: ['family-friendly'],
    estimatedPrice: 85,
    unitLabel: 'traveler',
    bookingCategory: 'tours-safaris',
  },
  {
    id: 'ho-mosi-oa-tunya',
    title: 'Mosi-oa-Tunya National Park',
    rating: 4.7,
    reviewCount: 365,
    category: 'National Parks',
    location: 'Livingstone, Zambia',
    summary:
      'Explore misty gorge rim viewpoints, Knife-Edge Bridge, and guided rhino tracking on the Zambian bank of Victoria Falls.',
    highlights: ['16 Victoria Falls viewpoints', 'Guided white rhino tracking', 'Rainforest gorge trails'],
    imageUrl: '/src/assets/images/hero_victoria_falls_1795960066850.jpg',
    essentialsTags: ['outdoors', 'travelers-choice'],
    estimatedPrice: 75,
    unitLabel: 'traveler',
    bookingCategory: 'attractions',
  },
  {
    id: 'ho-batoka-sky',
    title: 'Batoka Sky Helicopters And Microlights',
    rating: 4.6,
    reviewCount: 622,
    category: 'Sightseeing Tours, Boat Tours',
    location: 'Livingstone, Zambia',
    summary:
      'Soar directly above the "Flight of Angels" over Victoria Falls and sweep low along Batoka Gorge in panoramic helicopters or open-cockpit microlights.',
    highlights: ['15-min & 25-min scenic Falls flights', 'Batoka Gorge low-level canyon loop', 'Maramba helipad departure'],
    imageUrl: '/src/assets/images/adventure_gorge_swing_1796082565303.jpg',
    essentialsTags: ['travelers-choice', 'outdoors'],
    estimatedPrice: 195,
    unitLabel: 'traveler',
    bookingCategory: 'adventure',
  },
  {
    id: 'ho-south-luangwa',
    title: 'South Luangwa National Park',
    rating: 4.9,
    reviewCount: 93,
    category: 'National Parks, Parks',
    location: 'Zambia',
    summary:
      'World-renowned walking safari frontier featuring exhilarating on-foot tracking and nocturnal predator game drives.',
    highlights: ['On-foot bush tracking', 'Night spotlight drives', 'Leopard & wild dog sightings'],
    imageUrl: '/src/assets/images/wildlife_leopard_safari_1795999570189.jpg',
    essentialsTags: ['travelers-choice', 'outdoors'],
    estimatedPrice: 145,
    unitLabel: 'traveler',
    bookingCategory: 'wildlife',
  },
  {
    id: 'ho-maano-adventures',
    title: 'Maano Adventures And Tours',
    rating: 4.9,
    reviewCount: 674,
    category: 'Boat Tours, Kayaking & Canoeing',
    location: 'Livingstone, Zambia',
    summary:
      'Locally owned Livingstone adventure operator offering high-energy Devil’s Pool crossings, kayaking, gorge swings, and custom Zambezi river excursions.',
    highlights: ['Locally owned guide team', 'Kayaking & multi-activity combos', 'Private river boat charters'],
    imageUrl: '/src/assets/images/attraction_devils_pool_1796082565000.jpg',
    essentialsTags: ['travelers-choice', 'outdoors'],
    estimatedPrice: 125,
    unitLabel: 'traveler',
    bookingCategory: 'adventure',
  },
  {
    id: 'ho-savannah-southern',
    title: 'Savannah Southern Safaris',
    rating: 4.8,
    reviewCount: 80,
    category: 'Private Tours, Safaris',
    location: 'Livingstone, Zambia',
    summary:
      'Bespoke private 4x4 day safaris, gorge adventures, and cross-park photographic itineraries tailored around your travel dates.',
    highlights: ['Private dedicated safari guide', 'Flexible sunrise departures', 'Custom Livingstone & Park loops'],
    imageUrl: '/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg',
    essentialsTags: ['family-friendly', 'outdoors'],
    estimatedPrice: 165,
    unitLabel: 'traveler',
    bookingCategory: 'tours-safaris',
  },
  {
    id: 'ho-zambezi-rafting-day',
    title: 'Zambezi Rafting Day Tours',
    rating: 4.9,
    reviewCount: 102,
    category: 'River Rafting & Tubing',
    location: 'Livingstone, Zambia',
    summary:
      'Adrenaline-charged Zambezi white-water rafting runs covering rapids #1 through #18 with cliffside lunch and gear included.',
    highlights: ['Rapid #1 to #18 full canyon run', 'Helmets, lifejackets & dry bags', 'Cold drinks at gorge exit'],
    imageUrl: '/src/assets/images/adventure_zambezi_rafting_1795999570674.jpg',
    essentialsTags: ['outdoors', 'travelers-choice'],
    estimatedPrice: 150,
    unitLabel: 'traveler',
    bookingCategory: 'adventure',
  },
];

// SECTION 5B: RESORTS (Exact 10 properties & supplied metrics)
export const RESORTS_COLLECTION: DiscoveryItem[] = [
  {
    id: 'res-mfuwe-lodge',
    title: 'Mfuwe Lodge - The Bushcamp Company',
    rating: 4.9,
    reviewCount: 1038,
    category: 'Luxury Safari Lodge',
    location: 'South Luangwa National Park',
    summary:
      'Iconic 18-chalet riverside lodge overlooking two active lagoons inside South Luangwa—famous for wild elephants strolling right through its thatched lobby during mango season.',
    highlights: ['Lagoon-facing timber chalets', 'Spa & infinity pool deck', '5 minutes inside Mfuwe Gate'],
    imageUrl: '/src/assets/images/lodge_zambezi_safari_1795960068640.jpg',
    essentialsTags: ['travelers-choice', 'family-friendly'],
    estimatedPrice: 480,
    unitLabel: 'night',
    bookingCategory: 'accommodation',
    isProperty: true,
  },
  {
    id: 'res-tongabezi-lodge',
    title: 'Tongabezi Lodge',
    rating: 4.8,
    reviewCount: 682,
    category: 'Romantic Riverfront Lodge',
    location: 'Livingstone',
    summary:
      'Hand-crafted open-air river houses and cottages perched on a tranquil bend of the Zambezi upstream of Victoria Falls, complete with private valet and sampan floating dining.',
    highlights: ['Private floating candlelit river dining', 'Exclusive houses & river cottages', 'Complimentary sunrise boat rides'],
    imageUrl: '/src/assets/images/wellness_riverside_spa_1795999573079.jpg',
    essentialsTags: ['travelers-choice', 'nightlife'],
    estimatedPrice: 590,
    unitLabel: 'night',
    bookingCategory: 'accommodation',
    isProperty: true,
  },
  {
    id: 'res-flatdogs-camp',
    title: 'Flatdogs Camp',
    rating: 4.9,
    reviewCount: 855,
    category: 'Riverside Safari Camp',
    location: 'South Luangwa National Park',
    summary:
      'Welcoming riverside safari camp beside the Luangwa River offering luxury tents, Jackalberry treehouse rooms, à la carte dining, and top-rated guides.',
    highlights: ['Luxury tents & treehouse suites', 'À la carte dining flexibility', 'Steps from Mfuwe main bridge'],
    imageUrl: '/src/assets/images/camp_south_luangwa_1795960068206.jpg',
    essentialsTags: ['travelers-choice', 'family-friendly'],
    estimatedPrice: 285,
    unitLabel: 'night',
    bookingCategory: 'accommodation',
    isProperty: true,
  },
  {
    id: 'res-royal-zambezi',
    title: 'Royal Zambezi Lodge',
    rating: 4.9,
    reviewCount: 445,
    category: 'Luxury River Lodge',
    location: 'Lower Zambezi National Park',
    summary:
      'Contemporary timber-and-canvas presidential suites on the unspoiled banks of the Lower Zambezi with an award-winning bush spa, private airstrip, and river cruises.',
    highlights: ['Private plunge-pool suites', 'Bush spa overlooking river', 'Tiger fishing & canoe safaris'],
    imageUrl: '/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg',
    essentialsTags: ['travelers-choice', 'outdoors'],
    estimatedPrice: 640,
    unitLabel: 'night',
    bookingCategory: 'accommodation',
    isProperty: true,
  },
  {
    id: 'res-chiawa-camp',
    title: 'Chiawa Camp',
    rating: 5.0,
    reviewCount: 333,
    category: 'Premier Safari Camp',
    location: 'Lower Zambezi National Park',
    summary:
      'Family-owned pioneer luxury tented camp tucked under mahogany trees on the Zambezi bank, offering elevated viewing decks, walking safaris, and boat excursions.',
    highlights: ['5.0-rated guiding excellence', 'Raised mahogany timber verandas', 'Canoe, boat & 4x4 safaris'],
    imageUrl: '/src/assets/images/lodge_zambezi_safari_1795960068640.jpg',
    essentialsTags: ['travelers-choice', 'outdoors'],
    estimatedPrice: 720,
    unitLabel: 'night',
    bookingCategory: 'accommodation',
    isProperty: true,
  },
  {
    id: 'res-shenton-kaingo',
    title: 'Shenton Safaris Kaingo Camp',
    rating: 5.0,
    reviewCount: 207,
    category: 'Photographic Bush Camp',
    location: 'South Luangwa National Park',
    summary:
      'Intimate 6-chalet wilderness camp renowned among wildlife photographers for its sunken hippo, carmine bee-eater, and lagoon hides plus sleepout decks.',
    highlights: ['World-class sunken wildlife hides', 'Private Elephant Hide sleepout', 'Personal guiding attention'],
    imageUrl: '/src/assets/images/wildlife_leopard_safari_1795999570189.jpg',
    essentialsTags: ['travelers-choice', 'hidden-gems'],
    estimatedPrice: 680,
    unitLabel: 'night',
    bookingCategory: 'accommodation',
    isProperty: true,
  },
  {
    id: 'res-kafunta-river',
    title: 'Kafunta River Lodge',
    rating: 4.9,
    reviewCount: 392,
    category: 'Safari Lodge & Hot Spring',
    location: 'South Luangwa National Park',
    summary:
      'Classic Luangwa lodge featuring 8 spacious chalets, a scenic infinity pool, and Zambia’s only natural geothermal hot tub overlooking the game-rich floodplain.',
    highlights: ['Natural geothermal bush hot tub', 'Pontoon river crossing into park', 'Panoramic floodplain dining deck'],
    imageUrl: '/src/assets/images/camp_south_luangwa_1795960068206.jpg',
    essentialsTags: ['travelers-choice', 'family-friendly'],
    estimatedPrice: 460,
    unitLabel: 'night',
    bookingCategory: 'accommodation',
    isProperty: true,
  },
  {
    id: 'res-chindeni-bushcamp',
    title: 'Chindeni Bushcamp - The Bushcamp Company',
    rating: 4.9,
    reviewCount: 232,
    category: 'Boutique Bushcamp',
    location: 'South Luangwa National Park',
    summary:
      'Four elevated canvas tents set on a stunning permanent oxbow lagoon beneath the Nchindeni Hills, offering secluded walking safaris and serene sundowners.',
    highlights: ['Only 4 lagoon-front canvas tents', 'Guided remote walking safaris', 'Backdrop of Nchindeni Hills'],
    imageUrl: '/src/assets/images/accommodation_campsite_lodge_1795999573027.jpg',
    essentialsTags: ['hidden-gems', 'outdoors'],
    estimatedPrice: 610,
    unitLabel: 'night',
    bookingCategory: 'accommodation',
    isProperty: true,
  },
  {
    id: 'res-chongwe-camp',
    title: 'Time + Tide Chongwe Camp',
    rating: 4.9,
    reviewCount: 289,
    category: 'Luxury Tented Camp',
    location: 'Chiawa Conservancy',
    summary:
      'Located at the confluence of the Chongwe and Zambezi rivers, blending open-air sculpted suites with elephant-visited riverbanks and gourmet campfire cuisine.',
    highlights: ['Confluence of Chongwe & Zambezi', 'Al fresco dining under winterthorns', 'Day & night drives + river cruises'],
    imageUrl: '/src/assets/images/dining_lusaka_terrace_1795960069457.jpg',
    essentialsTags: ['travelers-choice', 'outdoors'],
    estimatedPrice: 575,
    unitLabel: 'night',
    bookingCategory: 'accommodation',
    isProperty: true,
  },
  {
    id: 'res-toka-leya',
    title: 'Wilderness Toka Leya',
    rating: 4.8,
    reviewCount: 250,
    category: 'Eco Safari Camp',
    location: 'Livingstone',
    summary:
      'Solar-powered luxury camp inside Mosi-oa-Tunya National Park offering shaded riverside decks, sustainability tours, and effortless access to Victoria Falls.',
    highlights: ['Located inside Mosi-oa-Tunya Park', 'Raised wooden walkways & decks', 'Rhino tracking & Falls transfers'],
    imageUrl: '/src/assets/images/wellness_riverside_spa_1795999573079.jpg',
    essentialsTags: ['family-friendly', 'outdoors'],
    estimatedPrice: 540,
    unitLabel: 'night',
    bookingCategory: 'accommodation',
    isProperty: true,
  },
];

// SECTION 5C: THE GREAT OUTDOORS (Exact 5 items & supplied metrics)
export const GREAT_OUTDOORS_COLLECTION: DiscoveryItem[] = [
  {
    id: 'go-devils-pool',
    title: "Devil's Pool",
    rating: 4.8,
    reviewCount: 1709,
    category: 'Geologic Formations',
    location: 'Livingstone',
    summary:
      'Iconic natural rock pool perched at the very brink of Victoria Falls, offering an unforgettable view over the cascading gorge.',
    highlights: ['Low-water seasonal access', 'Expert river safety guides', 'Includes Livingstone Island meal'],
    imageUrl: '/src/assets/images/attraction_devils_pool_1796082565000.jpg',
    essentialsTags: ['travelers-choice', 'outdoors'],
    estimatedPrice: 135,
    unitLabel: 'traveler',
    bookingCategory: 'attractions',
  },
  {
    id: 'go-victoria-falls',
    title: 'Victoria Falls',
    rating: 4.8,
    reviewCount: 1599,
    category: 'Waterfalls',
    location: 'Livingstone',
    summary:
      'Mosi-oa-Tunya ("The Smoke That Thunders") spans 1.7 kilometers in width and plunges over 100 meters into the narrow basalt gorge below.',
    highlights: ['All 16 Zambian rainforest viewpoints', 'Knife-Edge Bridge spray walk', 'Lunar rainbow views at full moon'],
    imageUrl: '/src/assets/images/hero_victoria_falls_1795960066850.jpg',
    essentialsTags: ['travelers-choice', 'family-friendly', 'outdoors'],
    estimatedPrice: 75,
    unitLabel: 'traveler',
    bookingCategory: 'attractions',
  },
  {
    id: 'go-chaminuka',
    title: 'Chaminuka Nature Reserve',
    rating: 4.1,
    reviewCount: 372,
    category: 'Nature & Wildlife Areas',
    location: 'Lusaka',
    summary:
      'Private 10,000-acre wildlife sanctuary and Zambian art estate northeast of Lusaka featuring boat rides, horseback trails, cheese tasting, and savanna drives.',
    highlights: ['45 minutes from Lusaka city', 'Guided game drives & lakeside walks', 'Over 70 mammal & 300 bird species'],
    imageUrl: '/src/assets/images/hotels/p2_chaminuka_lodge.jpg',
    artworkKey: 'chaminuka-reserve',
    essentialsTags: ['family-friendly', 'outdoors'],
    estimatedPrice: 65,
    unitLabel: 'traveler',
    bookingCategory: 'wildlife',
  },
  {
    id: 'go-mosi-oa-tunya',
    title: 'Mosi-oa-Tunya National Park',
    rating: 4.7,
    reviewCount: 365,
    category: 'National Parks',
    location: 'Livingstone',
    summary:
      'Lush UNESCO world heritage sanctuary safeguarding both the Victoria Falls rainforest and white rhino herds along the Upper Zambezi.',
    highlights: ['Rainforest trails & riverfront drives', 'White rhino conservation walks', 'Elephants & hippos along river'],
    imageUrl: '/src/assets/images/sponsored_zambezi_safari_1796082564112.jpg',
    essentialsTags: ['travelers-choice', 'outdoors'],
    estimatedPrice: 75,
    unitLabel: 'traveler',
    bookingCategory: 'attractions',
  },
  {
    id: 'go-batoka-sky',
    title: 'Batoka Sky Helicopters And Microlights',
    rating: 4.6,
    reviewCount: 622,
    category: 'Sightseeing Tours, Boat Tours',
    location: 'Livingstone',
    summary:
      'Aerial panorama flights over Victoria Falls, Zambezi River islands, and the dramatic zigzag chasms of Batoka Gorge.',
    highlights: ['Helicopter & open microlight flights', 'Aerial Victoria Falls photography', 'Optional Zambezi gorge combo'],
    imageUrl: '/src/assets/images/adventure_gorge_swing_1796082565303.jpg',
    essentialsTags: ['travelers-choice', 'outdoors'],
    estimatedPrice: 195,
    unitLabel: 'traveler',
    bookingCategory: 'adventure',
  },
];

// SECTION 7: BEST CITIES AND DESTINATIONS TO VISIT IN ZAMBIA (10 Destinations)
export const BEST_CITIES_ZAMBIA: DestinationHighlight[] = [
  {
    id: 'city-livingstone',
    name: 'Livingstone',
    province: 'Southern Province',
    tagline: 'Adventure Capital & Victoria Falls Gateway',
    description:
      'Zambia’s premier tourism hub along the Upper Zambezi, offering boutique riverside lodges, Batoka Gorge rafting, Mukuni Village heritage, and direct access to Victoria Falls.',
    topHighlights: [
      'Victoria Falls & Mosi-oa-Tunya National Park',
      'Zambezi sunset river cruises & Batoka white-water rafting',
      'The Livingstone Museum & Mukuni Royal Village',
    ],
    imageUrl: '/src/assets/images/livingstone_zambezi_elephants_1796160574155.jpg',
    filterCityMatch: 'Livingstone',
  },
  {
    id: 'city-lusaka',
    name: 'Lusaka',
    province: 'Lusaka Province',
    tagline: 'Cosmopolitan Capital, Dining & Conference Hub',
    description:
      'A vibrant leafy capital pairing contemporary Zambian art galleries, botanical garden restaurants, national museums, and Lusaka National Park.',
    topHighlights: [
      'The Courtyard & Kabulonga fine dining terraces',
      'Lusaka National Park & Chilenje House #394',
      'Kabwata Cultural Village & Mulungushi Convention Centre',
    ],
    imageUrl: '/src/assets/images/city_lusaka_skyline_1796082567129.jpg',
    filterCityMatch: 'Lusaka',
  },
  {
    id: 'city-ndola',
    name: 'Ndola',
    province: 'Copperbelt Province',
    tagline: 'Historic Copperbelt Hub & Woodland Heritage',
    description:
      'Gateway to Zambia’s Copperbelt with wide tree-lined avenues, the Dag Hammarskjöld Memorial forest reserve, sunken limestone lakes, and warm regional hospitality.',
    topHighlights: [
      'Dag Hammarskjöld Memorial & Peace Museum',
      'Chichele Mofu giant tree & Lake Chilengwa',
      'Ndola Golf Club & Copperbelt Museum',
    ],
    imageUrl: '/src/assets/images/dag_hammarskjold_memorial_ndola_1796381256086.jpg',
    artworkKey: 'ndola-city',
    filterCityMatch: 'Ndola',
  },
  {
    id: 'city-kitwe',
    name: 'Kitwe',
    province: 'Copperbelt Province',
    tagline: 'Kafue River Bend & Modern Copperbelt City',
    description:
      'Dynamic commercial center resting along the Kafue River, featuring lush riverfront lodges, artisan markets, and easy access to Chembe Bird Sanctuary.',
    topHighlights: [
      'Chembe Bird Sanctuary & Mindolo Dam sailing',
      'Kafue River lodges & Copperbelt craft fairs',
      'Contemporary cafes & regional business venues',
    ],
    imageUrl: '/src/assets/images/hotels/p2_garden_court_kitwe.jpg',
    artworkKey: 'kitwe-city',
    filterCityMatch: 'Kitwe',
  },
  {
    id: 'city-siavonga',
    name: 'Siavonga',
    province: 'Southern Province',
    tagline: 'Lake Kariba Riviera & Lakeside Escapes',
    description:
      'Perched on steep green hills above sparkling Lake Kariba, Siavonga is Zambia’s favorite weekend lakeside escape for houseboats, sunset sailing, and Kariba Dam views.',
    topHighlights: [
      'Kariba Dam wall viewpoint & lakeside resorts',
      'Houseboat cruises & kapenta fishing nights',
      'Chirundu Fossil Forest excursions nearby',
    ],
    imageUrl: '/src/assets/images/attraction_kariba_siavonga_1796082566244.jpg',
    filterCityMatch: 'Siavonga',
  },
  {
    id: 'city-kafue',
    name: 'Kafue',
    province: 'Central / Southern / North-Western',
    tagline: 'Vast Kafue River Wetlands & Busanga Plains',
    description:
      'Spanning Zambia’s oldest and largest national park, Kafue rewards travelers with remote Busanga Plains hot-air ballooning, tree-climbing lions, and tranquil river camps.',
    topHighlights: [
      'Busanga Plains seasonal wildlife concentrations',
      'Kafue River boat safaris & sunset cruises',
      'Cheetah, wild dog & rare antelope habitats',
    ],
    imageUrl: '/src/assets/images/hotels/p2_ila_safari_lodge.jpg',
    filterCityMatch: 'Kafue National Park',
  },
  {
    id: 'city-victoria-falls',
    name: 'Victoria Falls',
    province: 'Southern Province',
    tagline: 'Mosi-oa-Tunya — One of the Seven Natural Wonders',
    description:
      'Stretching across a basalt fault line on the Zambezi River, Victoria Falls surrounds visitors with towering mist plumes, rainforest trails, Devil’s Pool, and scenic flights.',
    topHighlights: [
      'Knife-Edge Bridge & Boiling Pot rainforest walk',
      "Devil's Pool on Livingstone Island (dry season)",
      'Helicopter "Flight of Angels" & Victoria Falls Bridge',
    ],
    imageUrl: '/src/assets/images/hero_victoria_falls_1795960066850.jpg',
    filterCityMatch: 'Livingstone',
  },
  {
    id: 'city-kabwe',
    name: 'Kabwe',
    province: 'Central Province',
    tagline: 'Heartland Crossroads, Mulungushi Rock & Big Tree',
    description:
      'Historic Central Province town home to the monumental Mulungushi Rock of Authority, the centuries-old Big Tree National Monument, and nearby Lukanga Swamps.',
    topHighlights: [
      'Big Tree National Monument (400+ year fig tree)',
      'Mulungushi Rock historic independence site',
      'Mulungushi Dam recreational shoreline',
    ],
    imageUrl: '/src/assets/images/mukuyu_big_tree_kabwe_1796146399498.jpg',
    artworkKey: 'kabwe-city',
    filterCityMatch: 'Kabwe',
  },
  {
    id: 'city-kakumbi',
    name: 'Kakumbi',
    province: 'Eastern Province (Mfuwe)',
    tagline: 'South Luangwa Safari Heartland & Tribal Crafts',
    description:
      'Vibrant rural gateway community bordering South Luangwa National Park along the Luangwa River, celebrated for bush camps, Tribal Textiles workshops, and community safaris.',
    topHighlights: [
      'Gateway to Mfuwe Gate & South Luangwa bush camps',
      'Tribal Textiles hand-painted African fabric studio',
      'Community conservation walks & Mfuwe markets',
    ],
    imageUrl: '/src/assets/images/hotels/p2_mfuwe_lodge.jpg',
    filterCityMatch: 'South Luangwa',
  },
  {
    id: 'city-solwezi',
    name: 'Solwezi',
    province: 'North-Western Province',
    tagline: 'Emerald Miombo Highlands & Kifubwa Rock Art',
    description:
      'Lush green gateway to North-Western Zambia featuring Stone Age rock engravings at Kifubwa Gorge, cascading Zambezi headwater streams, and boutique business lodges.',
    topHighlights: [
      'Kifubwa Stream prehistoric rock engravings',
      'Miombo woodland trails & Mutanda Falls',
      'Gateway to West Lunga & Zambezi Source',
    ],
    imageUrl: '/src/assets/images/hotels/p2_kansanshi_hotel.jpg',
    artworkKey: 'solwezi-city',
    filterCityMatch: 'Solwezi',
  },
];

// SECTION 8: ZAMBIA TRAVEL TIPS (Exact 7 FAQ questions)
export const ZAMBIA_TRAVEL_TIPS: TravelTipFaq[] = [
  {
    id: 'faq-lusaka-transport',
    question: 'What are the transportation options from Lusaka to other cities?',
    answer:
      'From Lusaka (Kenneth Kaunda International Airport – LUN and Intercity Bus Terminus), travelers can take domestic scheduled flights via Proflight Zambia or Zambia Airways to Livingstone (approx. 1 hr 10 min), Mfuwe/South Luangwa (1 hr 10 min), Ndola (45 min), and Solwezi (1 hr 15 min). Intercity luxury coach lines (such as Mazhandu, Juldan, and UBZ) and self-drive 4x4 car hire connect Lusaka along tarred highways to Livingstone, Siavonga, Kabwe, Ndola, Kitwe, and Chipata.',
  },
  {
    id: 'faq-south-luangwa',
    question: 'What are the transportation options to South Luangwa?',
    answer:
      'The fastest route is a 70-minute scheduled flight from Lusaka (LUN) to Mfuwe Airport (MFU), followed by a 35–60 minute 4x4 camp transfer across the Luangwa River bridge. Overland travelers can also drive or take an intercity coach along the Great East Road from Lusaka to Chipata (~8 hours) and continue 125 km northwest on a surfaced road to Mfuwe.',
  },
  {
    id: 'faq-lower-zambezi',
    question: 'What are popular activities in Lower Zambezi?',
    answer:
      'Lower Zambezi National Park is prized for water-and-land combinations: guided canoeing along quiet side channels past elephants, sunset riverboat cruises, catch-and-release tiger fishing, open 4x4 day and night game drives beneath the Zambezi escarpment, and armed walking safaris during the dry season.',
  },
  {
    id: 'faq-plan-safari',
    question: 'How can I plan a safari experience in Zambia?',
    answer:
      'Start by matching your season: May–October brings dry weather, dense wildlife around rivers, and walking safaris, while November–April (Emerald Season) offers lush green scenery, migratory birds, and dramatic Victoria Falls flows. Many itineraries pair 3 nights in Livingstone with 4–5 nights in South Luangwa or Lower Zambezi—book domestic flight connections, park transfers, and bush camps together in one Trip Bill.',
  },
  {
    id: 'faq-luangwa-camps',
    question: 'What are the experiences at Luangwa Camps in Zambia?',
    answer:
      'Luangwa camps range from lively riverside lodges near Mfuwe Gate to intimate 4-tent seasonal bushcamps deep in the park. Typical days include dawn tea around the campfire, 4-hour morning walking safaris or game drives, mid-day lagoon-side relaxation, afternoon tea, and late-afternoon drives continuing after dark with a spotlight for leopards and nocturnal wildlife.',
  },
  {
    id: 'faq-victoria-falls',
    question: 'What can I do in the Victoria Falls area?',
    answer:
      'Visitors in Livingstone can walk the rainforest paths inside Mosi-oa-Tunya National Park, cross by boat to Livingstone Island and Devil’s Pool (seasonal low water), raft Class IV–V rapids in Batoka Gorge, try the Gorge Swing or helicopter "Flight of Angels", cruise the Upper Zambezi at sunset, and visit Mukuni Royal Village and The Livingstone Museum.',
  },
  {
    id: 'faq-visa',
    question: 'What are the visa requirements for Zambia?',
    answer:
      'Many nationalities—including travelers from the UK, EU, US, Canada, Australia, and SADC nations—are visa-exempt or eligible for free/streamlined e-Visas or visas on arrival, depending on current Ministry of Home Affairs regulations. Travelers visiting both Zambia and Zimbabwe at Victoria Falls frequently use the KAZA Univisa. Always confirm up-to-date requirements on Zambia Immigration (eservices.zambiaimmigration.gov.zm) before departure.',
  },
];
