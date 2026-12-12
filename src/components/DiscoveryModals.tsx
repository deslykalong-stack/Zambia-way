import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  Calendar,
  Check,
  Heart,
  Info,
  MapPin,
  MessageSquareText,
  Minus,
  Plus,
  Search,
  Send,
  X,
} from 'lucide-react';
import {
  DestinationHighlight,
  DiscoveryItem,
  ESSENTIALS_CATEGORIES,
  FORUM_DISCUSSIONS,
  ForumDiscussion,
  ForumReply,
  GREAT_OUTDOORS_COLLECTION,
  HIGH_OCTANE_COLLECTION,
  RESORTS_COLLECTION,
  THINGS_TO_DO_ATTRACTIONS,
} from '../data/discoveryData';
import { BubbleRating } from './BubbleRating';
import { DiscoveryArtwork } from './DiscoveryArtwork';
import { SeeAllSectionType } from './DiscoverySections';
import { CityFilter } from '../types/booking';

export interface FooterInfoTopic {
  title: string;
  subtitle: string;
  body: string[];
}

interface DiscoveryDetailModalProps {
  item: DiscoveryItem | null;
  defaultDate: string;
  defaultGuests: number;
  defaultNights: number;
  isFavourite: boolean;
  onToggleFavourite: (id: string) => void;
  onClose: () => void;
  onAddToTrip: (item: DiscoveryItem, quantity: number, date: string) => void;
}

export const DiscoveryDetailModal: React.FC<DiscoveryDetailModalProps> = ({
  item,
  defaultDate,
  defaultGuests,
  defaultNights,
  isFavourite,
  onToggleFavourite,
  onClose,
  onAddToTrip,
}) => {
  const initialQty = item?.unitLabel === 'night' ? defaultNights : defaultGuests;
  const [quantity, setQuantity] = useState<number>(Math.max(1, initialQty));
  const [selectedDate, setSelectedDate] = useState<string>(defaultDate);

  React.useEffect(() => {
    if (!item) return;
    setQuantity(Math.max(1, item.unitLabel === 'night' ? defaultNights : defaultGuests));
    setSelectedDate(defaultDate);
  }, [item, defaultDate, defaultGuests, defaultNights]);

  if (!item) return null;

  const estimatedTotal = item.estimatedPrice * quantity;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-black/10">
        <div className="relative">
          <DiscoveryArtwork
            title={item.title}
            imageUrl={item.imageUrl}
            artworkKey={item.artworkKey}
            aspectClass="aspect-[16/9]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close details"
            className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 hover:bg-white text-[#002B11] flex items-center justify-center shadow-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() => onToggleFavourite(item.id)}
            aria-pressed={isFavourite}
            aria-label={isFavourite ? 'Remove from favourites' : 'Save to favourites'}
            className={`absolute top-3.5 right-14 w-9 h-9 rounded-full flex items-center justify-center shadow-md cursor-pointer ${
              isFavourite ? 'bg-[#002B11] text-[#34E0A1]' : 'bg-white/95 text-[#002B11]'
            }`}
          >
            <Heart className="w-4 h-4" fill={isFavourite ? 'currentColor' : 'none'} />
          </button>
        </div>

        <div className="p-6 overflow-y-auto thin-scrollbar space-y-5">
          <div>
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#00AA6C] mb-1">
              <MapPin className="w-3.5 h-3.5" />
              <span>{item.location}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#002B11]/65">{item.category}</span>
            </div>
            <h2 className="text-2xl font-display font-extrabold text-[#002B11] leading-tight">
              {item.title}
            </h2>
            <div className="mt-2">
              <BubbleRating rating={item.rating} reviewCount={item.reviewCount} size="md" />
            </div>
          </div>

          <p className="text-sm text-[#002B11]/80 leading-relaxed">{item.summary}</p>

          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#002B11]/55">
              Key Highlights
            </h3>
            <ul className="space-y-1.5">
              {item.highlights.map((hl) => (
                <li
                  key={hl}
                  className="flex items-start gap-2 text-xs sm:text-sm text-[#002B11]/85"
                >
                  <Check className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          {item.isProperty && (
            <div className="flex items-start gap-2 p-3 rounded-xl bg-[#F2F2F2] text-[11px] text-[#002B11]/70 leading-relaxed">
              <Info className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
              <span>
                Visual representation: Photographs illustrate Zambian safari lodge and bushcamp environments. Confirm exact suite layouts and seasonal availability upon booking.
              </span>
            </div>
          )}

          {/* Add to Trip Configuration */}
          <div className="p-4 rounded-xl bg-[#F2F2F2]/80 border border-black/[0.06] grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="discovery-date-input"
                className="block text-[11px] font-bold uppercase tracking-wider text-[#002B11]/65 mb-1.5"
              >
                Preferred Date
              </label>
              <div className="relative flex items-center bg-white rounded-xl border border-black/10 px-3 py-2">
                <Calendar className="w-4 h-4 text-[#00AA6C] mr-2 shrink-0" />
                <input
                  id="discovery-date-input"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full text-xs font-semibold text-[#002B11] focus:outline-none"
                />
              </div>
            </div>

            <div>
              <span className="block text-[11px] font-bold uppercase tracking-wider text-[#002B11]/65 mb-1.5">
                {item.unitLabel === 'night' ? 'Nights' : 'Travelers'}
              </span>
              <div className="flex items-center justify-between bg-white rounded-xl border border-black/10 px-3 py-1.5">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-7 h-7 rounded-full hover:bg-[#F2F2F2] flex items-center justify-center text-[#002B11] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="text-sm font-mono font-bold text-[#002B11] tabular-nums">
                  {quantity} {item.unitLabel}
                  {quantity > 1 ? 's' : ''}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(30, q + 1))}
                  aria-label="Increase quantity"
                  className="w-7 h-7 rounded-full hover:bg-[#F2F2F2] flex items-center justify-center text-[#002B11] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="px-6 py-4 border-t border-black/[0.08] bg-[#FAFAFA] flex items-center justify-between gap-4 shrink-0">
          <div>
            <div className="text-[11px] text-[#002B11]/60 tabular-nums">
              ${item.estimatedPrice} × {quantity} {item.unitLabel}
              {quantity > 1 ? 's' : ''}
            </div>
            <div className="text-xl font-display font-extrabold text-[#002B11] tabular-nums">
              ${estimatedTotal.toLocaleString()}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onAddToTrip(item, quantity, selectedDate);
              onClose();
            }}
            className="px-6 py-3 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white font-display font-bold text-sm transition-colors cursor-pointer"
          >
            Add to Trip Bill
          </button>
        </div>
      </div>
    </div>
  );
};

interface SeeAllModalProps {
  section: SeeAllSectionType | null;
  favouriteIds: Set<string>;
  onToggleFavourite: (id: string) => void;
  onSelectItem: (item: DiscoveryItem) => void;
  onSelectForum: (thread: ForumDiscussion) => void;
  onClose: () => void;
}

export const SeeAllModal: React.FC<SeeAllModalProps> = ({
  section,
  favouriteIds,
  onToggleFavourite,
  onSelectItem,
  onSelectForum,
  onClose,
}) => {
  const [filterText, setFilterText] = useState('');

  React.useEffect(() => {
    setFilterText('');
  }, [section]);

  const config = useMemo(() => {
    if (!section) return null;
    if (section === 'things-to-do') {
      return {
        title: 'Things to Do in Zambia',
        subtitle: 'All 12 top-rated Zambian attractions, national parks & historic sites',
        items: THINGS_TO_DO_ATTRACTIONS,
      };
    }
    if (section === 'high-octane') {
      return {
        title: 'Zambia is great for: High-Octane',
        subtitle: '10 adrenaline rafting, canoeing, microlight & adventure operators',
        items: HIGH_OCTANE_COLLECTION,
      };
    }
    if (section === 'resorts') {
      return {
        title: 'Zambia is great for: Resorts',
        subtitle: '10 premier Zambian safari lodges & bushcamps (illustrative photography)',
        items: RESORTS_COLLECTION,
      };
    }
    if (section === 'great-outdoors') {
      return {
        title: 'Zambia is great for: The Great Outdoors',
        subtitle: 'Natural wonders, wildlife parks & aerial sightseeing across Zambia',
        items: GREAT_OUTDOORS_COLLECTION,
      };
    }
    if (section === 'essentials') {
      const uniqueMap = new Map<string, DiscoveryItem>();
      [
        ...THINGS_TO_DO_ATTRACTIONS,
        ...HIGH_OCTANE_COLLECTION,
        ...RESORTS_COLLECTION,
        ...GREAT_OUTDOORS_COLLECTION,
      ].forEach((i) => {
        if (!uniqueMap.has(i.title.toLowerCase())) {
          uniqueMap.set(i.title.toLowerCase(), i);
        }
      });
      return {
        title: 'Zambia Essentials Directory',
        subtitle: `Curated recommendations across ${ESSENTIALS_CATEGORIES.length} Essential themes`,
        items: Array.from(uniqueMap.values()),
      };
    }
    return {
      title: 'Trending in the Zambia Forums',
      subtitle: 'Active travel planning threads from fellow Zambia explorers',
      items: [] as DiscoveryItem[],
    };
  }, [section]);

  if (!section || !config) return null;

  const q = filterText.trim().toLowerCase();
  const filteredItems = config.items.filter(
    (item) =>
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q)
  );

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={config.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-5xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-black/10">
        <div className="px-6 py-4 border-b border-black/[0.08] flex items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-display font-extrabold text-[#002B11]">
              {config.title}
            </h2>
            <p className="text-xs text-[#002B11]/65 mt-0.5">{config.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-[#F2F2F2] hover:bg-[#E5E5E5] flex items-center justify-center text-[#002B11] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {section !== 'forums' && (
          <div className="px-6 py-3 bg-[#FAFAFA] border-b border-black/[0.06]">
            <div className="relative max-w-md">
              <Search className="w-4 h-4 text-[#00AA6C] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={filterText}
                onChange={(e) => setFilterText(e.target.value)}
                placeholder="Filter by name, city or category..."
                className="w-full pl-9 pr-3 py-2 rounded-full bg-white border border-black/15 text-xs text-[#002B11] focus:outline-none focus:ring-2 focus:ring-[#00AA6C]"
              />
            </div>
          </div>
        )}

        <div className="p-6 overflow-y-auto thin-scrollbar flex-1">
          {section === 'forums' ? (
            <div className="space-y-4">
              {FORUM_DISCUSSIONS.map((thread) => (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectForum(thread);
                  }}
                  className="w-full text-left p-5 rounded-2xl border border-black/[0.08] hover:border-[#00AA6C] hover:bg-[#F2F2F2]/40 transition-all cursor-pointer"
                >
                  <div className="flex items-center justify-between text-xs text-[#00AA6C] font-semibold mb-1">
                    <span>{thread.category}</span>
                    <span className="text-[#002B11]/55">{thread.lastActive}</span>
                  </div>
                  <h3 className="text-base font-display font-bold text-[#002B11]">
                    {thread.title}
                  </h3>
                  <p className="text-xs text-[#002B11]/70 mt-1.5 leading-relaxed">
                    {thread.excerpt}
                  </p>
                  <div className="mt-3 text-xs text-[#002B11]/65 flex items-center justify-between">
                    <span>By {thread.author}</span>
                    <span className="font-mono font-bold text-[#002B11] tabular-nums">
                      {thread.repliesCount} replies
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ) : filteredItems.length === 0 ? (
            <p className="text-center py-12 text-sm text-[#002B11]/65">
              No items match “{filterText}”.
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredItems.map((item) => {
                const fav = favouriteIds.has(item.id);
                return (
                  <div
                    key={`modal-${item.id}`}
                    className="rounded-xl border border-black/[0.08] overflow-hidden flex flex-col bg-white hover:shadow-md transition-shadow"
                  >
                    <div className="relative">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectItem(item);
                        }}
                        className="block w-full cursor-pointer"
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
                        onClick={() => onToggleFavourite(item.id)}
                        aria-label="Toggle favourite"
                        className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center shadow-sm cursor-pointer ${
                          fav ? 'bg-[#002B11] text-[#34E0A1]' : 'bg-white/95 text-[#002B11]'
                        }`}
                      >
                        <Heart className="w-3.5 h-3.5" fill={fav ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                    <div
                      onClick={() => {
                        onClose();
                        onSelectItem(item);
                      }}
                      className="p-3.5 space-y-1.5 cursor-pointer flex-1 flex flex-col justify-between"
                    >
                      <div>
                        <h3 className="text-sm font-display font-bold text-[#002B11] line-clamp-2">
                          {item.title}
                        </h3>
                        <div className="mt-1">
                          <BubbleRating rating={item.rating} reviewCount={item.reviewCount} />
                        </div>
                        <p className="text-[11px] text-[#002B11]/60 mt-1">
                          {item.category} · {item.location}
                        </p>
                      </div>
                      <div className="pt-2 flex items-center justify-between text-xs font-semibold text-[#002B11] border-t border-black/[0.05]">
                        <span className="tabular-nums">From ${item.estimatedPrice}</span>
                        <span className="text-[#00AA6C]">View &amp; Book →</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

interface ForumThreadModalProps {
  thread: ForumDiscussion | null;
  onClose: () => void;
}

export const ForumThreadModal: React.FC<ForumThreadModalProps> = ({
  thread,
  onClose,
}) => {
  const [replyDraft, setReplyDraft] = useState('');
  const [localReplies, setLocalReplies] = useState<ForumReply[]>([]);

  React.useEffect(() => {
    setReplyDraft('');
    setLocalReplies([]);
  }, [thread]);

  if (!thread) return null;

  const allReplies = [...thread.replies, ...localReplies];

  const handlePostReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyDraft.trim()) return;
    setLocalReplies((prev) => [
      ...prev,
      {
        id: `local-${Date.now()}`,
        author: 'You (Guest Traveler)',
        date: 'Just now',
        text: replyDraft.trim(),
      },
    ]);
    setReplyDraft('');
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={thread.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col shadow-2xl border border-black/10">
        <div className="px-6 py-4 border-b border-black/[0.08] flex items-start justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00AA6C] mb-1">
              <MessageSquareText className="w-3.5 h-3.5" />
              <span>{thread.category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#002B11]/55">{thread.lastActive}</span>
            </div>
            <h2 className="text-xl font-display font-extrabold text-[#002B11]">
              {thread.title}
            </h2>
            <p className="text-xs text-[#002B11]/65 mt-1">
              Started by <strong className="text-[#002B11]">{thread.author}</strong> ·{' '}
              {thread.repliesCount + localReplies.length} replies
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close discussion"
            className="w-9 h-9 rounded-full bg-[#F2F2F2] flex items-center justify-center text-[#002B11] cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto thin-scrollbar space-y-5 flex-1">
          <div className="p-4 rounded-xl bg-[#F2F2F2]/80 border border-black/[0.06] text-sm text-[#002B11]/85 leading-relaxed">
            {thread.excerpt}
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#002B11]/55">
              Community Replies
            </h3>
            {allReplies.map((rep) => (
              <div
                key={rep.id}
                className="p-4 rounded-xl border border-black/[0.08] bg-white space-y-1.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <strong className="text-[#002B11]">{rep.author}</strong>
                  <span className="text-[#002B11]/50">{rep.date}</span>
                </div>
                <p className="text-xs sm:text-sm text-[#002B11]/80 leading-relaxed">
                  {rep.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={handlePostReply}
          className="px-6 py-4 border-t border-black/[0.08] bg-[#FAFAFA] flex items-center gap-2 shrink-0"
        >
          <input
            type="text"
            value={replyDraft}
            onChange={(e) => setReplyDraft(e.target.value)}
            placeholder="Share a tip or follow-up question..."
            className="flex-1 px-4 py-2.5 rounded-full bg-white border border-black/15 text-xs sm:text-sm text-[#002B11] focus:outline-none focus:ring-2 focus:ring-[#00AA6C]"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#002B11] hover:bg-[#003D18] text-white text-xs font-bold cursor-pointer shrink-0"
          >
            <Send className="w-3.5 h-3.5 text-[#34E0A1]" />
            Reply
          </button>
        </form>
      </div>
    </div>
  );
};

interface DestinationModalProps {
  destination: DestinationHighlight | null;
  onClose: () => void;
  onOpenDestinationHub: (destinationName: string) => void;
  onPlanTripToDestination: (destinationName: string) => void;
  onExploreCityListings: (cityFilter: CityFilter) => void;
}

export const DestinationModal: React.FC<DestinationModalProps> = ({
  destination,
  onClose,
  onOpenDestinationHub,
  onPlanTripToDestination,
  onExploreCityListings,
}) => {
  if (!destination) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={destination.name}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-xl w-full overflow-hidden flex flex-col shadow-2xl border border-black/10">
        <div className="relative">
          <DiscoveryArtwork
            title={destination.name}
            imageUrl={destination.imageUrl}
            artworkKey={destination.artworkKey}
            aspectClass="aspect-[16/9]"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close destination overview"
            className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-white/95 text-[#002B11] flex items-center justify-center shadow-md cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div>
            <div className="text-xs font-bold text-[#00AA6C] uppercase tracking-wider">
              {destination.province}
            </div>
            <h2 className="text-2xl font-display font-extrabold text-[#002B11] mt-0.5">
              {destination.name}
            </h2>
            <p className="text-xs font-semibold text-[#002B11]/65 mt-0.5">
              {destination.tagline}
            </p>
          </div>

          <p className="text-sm text-[#002B11]/80 leading-relaxed">
            {destination.description}
          </p>

          <div className="space-y-1.5">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#002B11]/55">
              Top Local Highlights
            </h3>
            <ul className="space-y-1.5">
              {destination.topHighlights.map((hl) => (
                <li
                  key={hl}
                  className="flex items-start gap-2 text-xs sm:text-sm text-[#002B11]/85"
                >
                  <Check className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                  <span>{hl}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-3 border-t border-black/[0.08] flex flex-wrap items-center justify-between gap-2.5">
            <button
              type="button"
              onClick={() => {
                onExploreCityListings(destination.filterCityMatch || 'All Zambia');
                onClose();
              }}
              className="text-xs font-bold text-[#002B11]/70 hover:text-[#00AA6C] underline underline-offset-4 cursor-pointer"
            >
              Filter Directory
            </button>
            <div className="flex flex-wrap items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={() => {
                  onPlanTripToDestination(destination.name);
                  onClose();
                }}
                className="px-4 py-2.5 rounded-full bg-[#EDF8F3] hover:bg-[#DFF3EA] border border-[#00AA6C]/30 text-xs font-bold text-[#002B11] cursor-pointer"
              >
                Plan a Trip Here
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenDestinationHub(destination.name);
                  onClose();
                }}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white font-display font-bold text-xs sm:text-sm transition-colors cursor-pointer"
              >
                Explore {destination.name}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface FooterInfoModalProps {
  topic: FooterInfoTopic | null;
  onClose: () => void;
}

export const FooterInfoModal: React.FC<FooterInfoModalProps> = ({
  topic,
  onClose,
}) => {
  if (!topic) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label={topic.title}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl border border-black/10">
        <div className="px-6 py-4 border-b border-black/[0.08] flex items-center justify-between">
          <div>
            <h2 className="text-lg font-display font-extrabold text-[#002B11]">
              {topic.title}
            </h2>
            <p className="text-xs text-[#002B11]/60">{topic.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="w-8 h-8 rounded-full bg-[#F2F2F2] flex items-center justify-center text-[#002B11] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="p-6 space-y-3 text-sm text-[#002B11]/80 leading-relaxed">
          {topic.body.map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
};
