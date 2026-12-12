import React from 'react';
import { Globe, Instagram, Mail, Share2, Youtube } from 'lucide-react';
import { CategoryFilter } from '../types/booking';
import { FooterInfoTopic } from './DiscoveryModals';

interface SiteFooterProps {
  currency: string;
  country: string;
  onChangeCurrency: (currency: string) => void;
  onChangeCountry: (country: string) => void;
  onSelectDirectoryCategory: (category: CategoryFilter) => void;
  onScrollToThingsToDo: () => void;
  onOpenTripPlanner?: () => void;
  onOpenBookingsDashboard?: () => void;
  onOpenInfoModal: (topic: FooterInfoTopic) => void;
}

const FOOTER_TOPICS: Record<string, FooterInfoTopic> = {
  'travel-stories': {
    title: 'ZambiaWay Travel Stories',
    subtitle: 'Field dispatches from Victoria Falls, South Luangwa & Lake Bangweulu',
    body: [
      'Explore seasonal guides written around Zambia’s real travel calendar: Emerald Season river cruising (November–April), Peak Victoria Falls water flow (March–June), and prime dry-season walking safaris (July–October).',
      'Save any attraction, camp, or river expedition straight to your unified Trip Bill to plan multi-province itineraries across Zambia.',
    ],
  },
  more: {
    title: 'More Across ZambiaWay',
    subtitle: '10 tourism categories in one itemized Trip Bill',
    body: [
      'ZambiaWay brings together Accommodation, Car Hire & Airport Transfers, Tours & Safaris, Restaurants, Adventure Activities, Wildlife Experiences, Attractions, Culture & Heritage, Events & MICE, and Wellness & Retreats.',
      'Use promo code ZAMBIA10 for 10% off or VICTORIA50 for $50 off qualifying itineraries.',
    ],
  },
  terms: {
    title: 'Terms of Use',
    subtitle: 'ZambiaWay Trip Planning & Directory Terms',
    body: [
      'ZambiaWay helps travelers browse curated tourism listings, compare itineraries, and generate itemized Trip Bill estimates across Zambia.',
      'All sample rates, park fees, and schedules are provided for trip-planning convenience and should be confirmed with the respective lodge, airline, or tour operator prior to final travel.',
    ],
  },
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'How ZambiaWay handles your trip preferences',
    body: [
      'Your Trip Bill selections and saved favourites are stored locally in your browser so your itinerary persists across page reloads without requiring an account.',
      'We do not sell personal travel itineraries or share browser storage preferences with external advertising networks.',
    ],
  },
  contact: {
    title: 'Contact ZambiaWay',
    subtitle: 'Lusaka & Livingstone Traveler Support Desk',
    body: [
      'Planning a group safari, corporate conference in Lusaka, or bespoke Victoria Falls & South Luangwa circuit?',
      'Reach our Zambia itinerary desk at hello@zambiaway.travel or visit our Livingstone & Lusaka partner desks.',
    ],
  },
  accessibility: {
    title: 'Accessibility Statement',
    subtitle: 'Inclusive travel planning across devices',
    body: [
      'ZambiaWay is engineered with high-contrast forest charcoal and crisp white palettes, keyboard-navigable controls, semantic landmarks, and accessible dialogs.',
      'If you encounter any usability barrier while planning your trip in Zambia, please let us know via Contact Us.',
    ],
  },
};

export const SiteFooter: React.FC<SiteFooterProps> = ({
  currency,
  country,
  onChangeCurrency,
  onChangeCountry,
  onSelectDirectoryCategory,
  onScrollToThingsToDo,
  onOpenTripPlanner,
  onOpenBookingsDashboard,
  onOpenInfoModal,
}) => {
  return (
    <footer className="no-print bg-[#002B11] text-white border-t border-white/10 pb-24 lg:pb-12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">
        {/* Top Grid: Brand + Links + Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Column */}
          <div className="md:col-span-4 space-y-3">
            <div className="inline-flex items-center gap-2.5">
              <span
                className="w-9 h-9 rounded-full bg-[#34E0A1] flex items-center justify-center shrink-0"
                aria-hidden="true"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <circle cx="8.5" cy="11" r="2.75" fill="#002B11" />
                  <circle cx="15.5" cy="11" r="2.75" fill="#002B11" />
                  <path d="M12 14.5L9.8 17.5H14.2L12 14.5Z" fill="#002B11" />
                  <path
                    d="M5.5 7.5C7.5 6 10 5.5 12 6.5C14 5.5 16.5 6 18.5 7.5"
                    stroke="#002B11"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
              <span className="text-xl font-display font-extrabold tracking-tight text-white">
                ZambiaWay
              </span>
            </div>
            <p className="text-sm font-semibold text-[#34E0A1]">
              Explore. Book. Experience Zambia.
            </p>
            <p className="text-xs text-white/70 leading-relaxed max-w-sm">
              Discover Zambia’s iconic waterfalls, national parks, safari lodges, river adventures, and cultural heritage—planned in one unified Trip Bill.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-5 grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-3 text-sm">
            <button
              type="button"
              onClick={() => onSelectDirectoryCategory('accommodation')}
              className="text-left text-white/85 hover:text-[#34E0A1] font-medium transition-colors cursor-pointer"
            >
              Hotels
            </button>
            <button
              type="button"
              onClick={onScrollToThingsToDo}
              className="text-left text-white/85 hover:text-[#34E0A1] font-medium transition-colors cursor-pointer"
            >
              Things to Do
            </button>
            <button
              type="button"
              onClick={() => onSelectDirectoryCategory('restaurants')}
              className="text-left text-white/85 hover:text-[#34E0A1] font-medium transition-colors cursor-pointer"
            >
              Restaurants
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal(FOOTER_TOPICS['travel-stories'])}
              className="text-left text-white/85 hover:text-[#34E0A1] font-medium transition-colors cursor-pointer"
            >
              Travel Stories
            </button>
            <button
              type="button"
              onClick={() => onSelectDirectoryCategory('tours-safaris')}
              className="text-left text-white/85 hover:text-[#34E0A1] font-medium transition-colors cursor-pointer"
            >
              Cruises
            </button>
            {onOpenTripPlanner && (
              <button
                type="button"
                onClick={onOpenTripPlanner}
                className="text-left text-white/85 hover:text-[#34E0A1] font-medium transition-colors cursor-pointer"
              >
                Trip Bill Planner
              </button>
            )}
            {onOpenBookingsDashboard && (
              <button
                type="button"
                onClick={onOpenBookingsDashboard}
                className="text-left text-white/85 hover:text-[#34E0A1] font-medium transition-colors cursor-pointer"
              >
                My Bookings
              </button>
            )}
            <button
              type="button"
              onClick={() => onOpenInfoModal(FOOTER_TOPICS['more'])}
              className="text-left text-white/85 hover:text-[#34E0A1] font-medium transition-colors cursor-pointer"
            >
              More
            </button>
          </div>

          {/* Currency & Country Selectors */}
          <div className="md:col-span-3 flex flex-col sm:flex-row md:flex-col gap-3">
            <label className="block">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-white/60 mb-1">
                Currency
              </span>
              <select
                value={currency}
                onChange={(e) => onChangeCurrency(e.target.value)}
                aria-label="Currency selector"
                className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/20 text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-[#34E0A1] cursor-pointer"
              >
                <option value="USD" className="text-[#002B11]">USD — US Dollar ($)</option>
                <option value="ZMW" className="text-[#002B11]">ZMW — Zambian Kwacha (K)</option>
                <option value="GBP" className="text-[#002B11]">GBP — British Pound (£)</option>
                <option value="EUR" className="text-[#002B11]">EUR — Euro (€)</option>
              </select>
            </label>

            <label className="block">
              <span className="block text-[11px] font-bold uppercase tracking-wider text-white/60 mb-1">
                Country / Region
              </span>
              <select
                value={country}
                onChange={(e) => onChangeCountry(e.target.value)}
                aria-label="Country selector"
                className="w-full px-3.5 py-2 rounded-xl bg-white/10 border border-white/20 text-xs font-semibold text-white focus:outline-none focus:ring-2 focus:ring-[#34E0A1] cursor-pointer"
              >
                <option value="Zambia" className="text-[#002B11]">Zambia (English)</option>
                <option value="South Africa" className="text-[#002B11]">Southern Africa</option>
                <option value="United Kingdom" className="text-[#002B11]">United Kingdom</option>
                <option value="United States" className="text-[#002B11]">United States</option>
              </select>
            </label>
          </div>
        </div>

        {/* Bottom Divider & Legal + Social Bar */}
        <div className="pt-6 border-t border-white/15 flex flex-col lg:flex-row lg:items-center justify-between gap-4 text-xs text-white/70">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <span className="font-semibold text-white">
              Copyright © 2026 ZambiaWay.
            </span>
            <button
              type="button"
              onClick={() => onOpenInfoModal(FOOTER_TOPICS['terms'])}
              className="hover:text-[#34E0A1] underline underline-offset-2 cursor-pointer"
            >
              Terms of Use
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal(FOOTER_TOPICS['privacy'])}
              className="hover:text-[#34E0A1] underline underline-offset-2 cursor-pointer"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal(FOOTER_TOPICS['contact'])}
              className="hover:text-[#34E0A1] underline underline-offset-2 cursor-pointer"
            >
              Contact Us
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal(FOOTER_TOPICS['accessibility'])}
              className="hover:text-[#34E0A1] underline underline-offset-2 cursor-pointer"
            >
              Accessibility Statement
            </button>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => onOpenInfoModal(FOOTER_TOPICS['travel-stories'])}
              aria-label="ZambiaWay Community Website"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#34E0A1] text-white hover:text-[#002B11] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Globe className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal(FOOTER_TOPICS['travel-stories'])}
              aria-label="ZambiaWay Instagram Stories"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#34E0A1] text-white hover:text-[#002B11] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Instagram className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal(FOOTER_TOPICS['travel-stories'])}
              aria-label="ZambiaWay Video Guides"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#34E0A1] text-white hover:text-[#002B11] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Youtube className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal(FOOTER_TOPICS['contact'])}
              aria-label="Email ZambiaWay"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#34E0A1] text-white hover:text-[#002B11] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Mail className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onOpenInfoModal(FOOTER_TOPICS['more'])}
              aria-label="Share ZambiaWay"
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#34E0A1] text-white hover:text-[#002B11] flex items-center justify-center transition-colors cursor-pointer"
            >
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
