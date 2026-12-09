import React, { useEffect, useRef, useState } from 'react';
import {
  BedDouble,
  Binoculars,
  Building2,
  Car,
  Compass,
  Download,
  Globe,
  Heart,
  Info,
  Landmark,
  LayoutGrid,
  LogIn,
  LogOut,
  MapPin,
  ReceiptText,
  Trees,
  Utensils,
  X,
} from 'lucide-react';
import { TravelerProfile } from './SignInModal';

export type NavActionId =
  | 'home'
  | 'directory'
  | 'accommodation'
  | 'transport'
  | 'safaris'
  | 'dining'
  | 'things-to-do'
  | 'popular-destinations'
  | 'places-to-stay'
  | 'restaurants'
  | 'things-to-do-zambia'
  | 'transport-services'
  | 'wildlife'
  | 'cultural-heritage'
  | 'trip-bill'
  | 'saved-favourites'
  | 'travel-information';

interface TopBarProps {
  activeNavId?: NavActionId;
  itemCount: number;
  favouritesCount: number;
  signedInUser: TravelerProfile | null;
  onOpenSignIn: () => void;
  onSignOut: () => void;
  onOpenDownload: () => void;
  onOpenFavourites: () => void;
  onOpenAiChat: () => void;
  onToggleTripBill: () => void;
  onNavigate: (action: NavActionId) => void;
}

interface DrawerNavItem {
  id: NavActionId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
}

const ZambiaWayLogoMark: React.FC = () => (
  <>
    <span
      className="w-8 h-8 rounded-full bg-[#34E0A1] flex items-center justify-center shrink-0"
      aria-hidden="true"
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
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
    <span>ZambiaWay</span>
  </>
);

const getInitials = (name: string): string => {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'ZW';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
};

export const TopBar: React.FC<TopBarProps> = ({
  activeNavId,
  itemCount,
  favouritesCount,
  signedInUser,
  onOpenSignIn,
  onSignOut,
  onOpenDownload,
  onOpenFavourites,
  onOpenAiChat,
  onToggleTripBill,
  onNavigate,
}) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const hamburgerBtnRef = useRef<HTMLButtonElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 50);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMenuOpen(false);
        window.setTimeout(() => hamburgerBtnRef.current?.focus(), 20);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  const handleDrawerSelect = (action: NavActionId) => {
    setIsMenuOpen(false);
    onNavigate(action);
  };

  const mainNavItems: DrawerNavItem[] = [
    { id: 'directory', label: 'Directory', icon: LayoutGrid },
    { id: 'accommodation', label: 'Accommodation', icon: BedDouble },
    { id: 'transport', label: 'Transport', icon: Car },
    { id: 'safaris', label: 'Safaris', icon: Binoculars },
    { id: 'dining', label: 'Dining', icon: Utensils },
    { id: 'things-to-do', label: 'Things to Do', icon: Compass },
  ];

  const exploreItems: DrawerNavItem[] = [
    { id: 'popular-destinations', label: 'Popular Destinations', icon: Globe },
    { id: 'places-to-stay', label: 'Places to Stay in Zambia', icon: Building2 },
    { id: 'restaurants', label: 'Restaurants in Zambia', icon: Utensils },
    { id: 'things-to-do-zambia', label: 'Things to Do in Zambia', icon: MapPin },
    { id: 'transport-services', label: 'Transport Services in Zambia', icon: Car },
    { id: 'wildlife', label: 'National Parks and Wildlife', icon: Trees },
    { id: 'cultural-heritage', label: 'Cultural Heritage', icon: Landmark },
  ];

  const travelToolItems: DrawerNavItem[] = [
    { id: 'trip-bill', label: 'Trip Bill', icon: ReceiptText, badge: itemCount },
    {
      id: 'saved-favourites',
      label: 'Saved Favourites',
      icon: Heart,
      badge: favouritesCount,
    },
    { id: 'travel-information', label: 'Travel Information', icon: Info },
  ];

  const renderSection = (title: string, items: DrawerNavItem[]) => (
    <div className="space-y-1">
      <div className="px-3 pb-1.5 text-[11px] font-bold uppercase tracking-wider text-[#002B11]/55">
        {title}
      </div>
      <div className="space-y-0.5">
        {items.map((item) => {
          const Icon = item.icon;
          const isActive = activeNavId === item.id;
          return (
            <button
              key={item.id}
              type="button"
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={() => handleDrawerSelect(item.id)}
              className={`w-full min-h-[44px] px-3 py-2.5 rounded-xl flex items-center justify-between gap-3 text-left transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C] ${
                isActive
                  ? 'bg-[#EDF8F3] text-[#002B11] font-bold'
                  : 'text-[#002B11] hover:bg-[#F5F7F5] font-medium'
              }`}
            >
              <span className="flex items-center gap-3 min-w-0">
                <Icon
                  className={`w-[18px] h-[18px] shrink-0 ${
                    isActive ? 'text-[#00AA6C]' : 'text-[#002B11]/70'
                  }`}
                />
                <span className="text-[15px] leading-snug truncate">
                  {item.label}
                </span>
              </span>
              {typeof item.badge === 'number' && (
                <span className="font-mono text-xs font-bold tabular-nums text-[#00AA6C] shrink-0">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );

  return (
    <>
      <header className="no-print sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-black/[0.08]">
        <div className="max-w-[1440px] mx-auto px-2.5 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          {/* LEFT: Hamburger Menu + ZambiaWay Branding */}
          <div className="flex items-center gap-1 sm:gap-2.5 min-w-0">
            <button
              ref={hamburgerBtnRef}
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={isMenuOpen}
              aria-controls="zambiaway-nav-drawer"
              className="w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center text-[#002B11] hover:bg-[#F2F2F2] active:bg-[#E5ECE7] transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C]"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="sm:w-[22px] sm:h-[22px]"
              >
                <line
                  x1="3.5"
                  y1="6.5"
                  x2="20.5"
                  y2="6.5"
                  stroke="#002B11"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <line
                  x1="3.5"
                  y1="12"
                  x2="20.5"
                  y2="12"
                  stroke="#002B11"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
                <line
                  x1="3.5"
                  y1="17.5"
                  x2="20.5"
                  y2="17.5"
                  stroke="#002B11"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <a
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="inline-flex items-center gap-1.5 sm:gap-2.5 text-base sm:text-xl font-display font-extrabold tracking-tight text-[#002B11] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C] rounded-md py-1 pr-1"
            >
              <ZambiaWayLogoMark />
            </a>
          </div>

          {/* RIGHT: Download, Favorite, AI Chat & Compact Trip Bill Icon + Count */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenDownload}
              aria-label="Download itinerary or travel guide"
              title="Download itinerary or travel guide"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#002B11] hover:bg-[#F2F2F2] active:bg-[#E5ECE7] transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C]"
            >
              <Download className="w-[17px] h-[17px] sm:w-[19px] sm:h-[19px]" />
            </button>

            <button
              type="button"
              onClick={onOpenFavourites}
              aria-label={`Saved favourites (${favouritesCount})`}
              title="Saved favourites"
              className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-[#002B11] hover:bg-[#F2F2F2] active:bg-[#E5ECE7] transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C]"
            >
              <Heart
                className={`w-[17px] h-[17px] sm:w-[19px] sm:h-[19px] ${
                  favouritesCount > 0 ? 'text-[#00AA6C] fill-[#00AA6C]/20' : ''
                }`}
              />
              {favouritesCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#00AA6C] text-white font-mono text-[10px] font-bold tabular-nums flex items-center justify-center leading-none">
                  {favouritesCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenAiChat}
              aria-label="Open ZambiaWay AI travel chat"
              title="AI Travel Chat"
              className="w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-[#EDF8F3] hover:bg-[#DFF3EA] border border-[#00AA6C]/30 text-[#002B11] transition-colors duration-150 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C]"
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="sm:w-[19px] sm:h-[19px]"
              >
                <path
                  d="M20 11.5C20 15.6421 16.4183 19 12 19C10.525 19 9.143 18.625 7.957 17.971L4 19L5.121 15.637C4.41 14.432 4 13.016 4 11.5C4 7.35786 7.58172 4 12 4C16.4183 4 20 7.35786 20 11.5Z"
                  stroke="#002B11"
                  strokeWidth="1.9"
                  strokeLinejoin="round"
                />
                <path
                  d="M12 8.1L12.75 10.35L15 11.1L12.75 11.85L12 14.1L11.25 11.85L9 11.1L11.25 10.35L12 8.1Z"
                  fill="#00AA6C"
                />
              </svg>
            </button>

            <button
              type="button"
              onClick={onToggleTripBill}
              aria-label={`Open Trip Bill (${itemCount} ${itemCount === 1 ? 'item' : 'items'})`}
              title="Trip Bill"
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3.5 h-8 sm:h-10 rounded-full bg-[#002B11] hover:bg-[#003D18] text-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34E0A1] focus-visible:ring-offset-2"
            >
              <ReceiptText className="w-4 h-4 text-[#34E0A1] shrink-0" />
              <span className="font-mono text-xs sm:text-sm font-bold tabular-nums text-[#34E0A1]">
                {itemCount}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Full-Height Slide-Out Navigation Drawer */}
      <div
        className={`no-print fixed inset-0 z-50 transition-opacity duration-200 motion-reduce:transition-none ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        aria-hidden={!isMenuOpen}
      >
        {/* Backdrop */}
        <div
          className="absolute inset-0 bg-black/45 backdrop-blur-[1px]"
          onClick={closeMenu}
          aria-hidden="true"
        />

        {/* Slide-Out Panel */}
        <nav
          id="zambiaway-nav-drawer"
          role="dialog"
          aria-modal={isMenuOpen}
          aria-label="ZambiaWay navigation menu"
          className={`relative w-[86vw] max-w-[360px] h-full bg-white shadow-2xl border-r border-black/[0.08] flex flex-col transform transition-transform duration-200 ease-out motion-reduce:transition-none ${
            isMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          {/* Drawer Top Bar */}
          <div className="px-4 sm:px-5 h-16 flex items-center justify-between gap-3 border-b border-black/[0.08] shrink-0">
            <a
              href="#top"
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={(e) => {
                e.preventDefault();
                handleDrawerSelect('home');
              }}
              className="inline-flex items-center gap-2.5 text-xl font-display font-extrabold tracking-tight text-[#002B11] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C] rounded-md"
            >
              <ZambiaWayLogoMark />
            </a>

            <button
              ref={closeBtnRef}
              type="button"
              tabIndex={isMenuOpen ? 0 : -1}
              onClick={closeMenu}
              aria-label="Close navigation menu"
              className="w-10 h-10 rounded-full bg-[#F2F2F2] hover:bg-[#E5ECE7] text-[#002B11] flex items-center justify-center transition-colors shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C]"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Sign In / Traveler Account Provision (above Main Navigation) */}
          {signedInUser ? (
            <div className="px-4 py-3.5 border-b border-black/[0.08] bg-[#EDF8F3]/75 flex items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-10 h-10 rounded-full bg-[#002B11] text-[#34E0A1] font-display font-extrabold text-xs flex items-center justify-center shrink-0">
                  {getInitials(signedInUser.fullName)}
                </span>
                <div className="min-w-0">
                  <div className="text-sm font-display font-bold text-[#002B11] truncate">
                    {signedInUser.fullName}
                  </div>
                  <div className="text-xs text-[#002B11]/65 truncate">
                    {signedInUser.email}
                  </div>
                </div>
              </div>
              <button
                type="button"
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={onSignOut}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-black/15 bg-white hover:bg-[#F2F2F2] text-xs font-bold text-[#002B11] shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00AA6C]"
              >
                <LogOut className="w-3.5 h-3.5 text-[#00AA6C]" />
                <span>Sign out</span>
              </button>
            </div>
          ) : (
            <div className="px-4 py-4 border-b border-black/[0.08] bg-[#F6F8F6] shrink-0">
              <button
                type="button"
                tabIndex={isMenuOpen ? 0 : -1}
                onClick={() => {
                  setIsMenuOpen(false);
                  onOpenSignIn();
                }}
                className="w-full min-h-[44px] px-4 py-2.5 rounded-full bg-[#002B11] hover:bg-[#003D18] text-white text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34E0A1]"
              >
                <LogIn className="w-4 h-4 text-[#34E0A1] shrink-0" />
                <span>Sign in</span>
              </button>
              <p className="mt-2 text-xs text-[#002B11]/65 text-center">
                Save your traveler profile for Trip Bill quotes &amp; favourites
              </p>
            </div>
          )}

          {/* Drawer Scrollable Navigation Sections */}
          <div className="flex-1 overflow-y-auto thin-scrollbar px-3 py-5 space-y-5">
            {renderSection('MAIN NAVIGATION', mainNavItems)}

            <div className="pt-5 border-t border-black/[0.07]">
              {renderSection('EXPLORE ZAMBIA', exploreItems)}
            </div>

            <div className="pt-5 border-t border-black/[0.07]">
              {renderSection('TRAVEL TOOLS', travelToolItems)}
            </div>
          </div>
        </nav>
      </div>
    </>
  );
};
