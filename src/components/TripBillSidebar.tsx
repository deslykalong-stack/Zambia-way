import React, { useState } from 'react';
import {
  BedDouble,
  Binoculars,
  Building2,
  Car,
  ChevronDown,
  ChevronRight,
  Compass,
  Landmark,
  MapPin,
  Minus,
  Mountain,
  Plus,
  ReceiptText,
  Sparkles,
  Tag,
  Trash2,
  Utensils,
  X,
} from 'lucide-react';
import { CATEGORY_LABELS, CATEGORY_ORDER } from '../data/catalog';
import {
  BookingCategory,
  PromoCodeState,
  TripItem,
} from '../types/booking';

interface TripBillSidebarProps {
  items: TripItem[];
  subtotal: number;
  promo: PromoCodeState | null;
  discountAmount: number;
  taxRatePercent: number;
  taxAmount: number;
  grandTotal: number;
  isCollapsed: boolean;
  isMobileOpen: boolean;
  onToggleCollapse: () => void;
  onCloseMobile: () => void;
  onOpenMobile: () => void;
  onUpdateQuantity: (cartItemId: string, nextQty: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onApplyPromo: (code: string) => { ok: boolean; message: string };
  onRemovePromo: () => void;
  onChangeTaxRate: (rate: number) => void;
  onClearTrip: () => void;
  onLoadSampleTrip: () => void;
  onProceedToCheckout: () => void;
  onOpenFullPlanner?: () => void;
  drawerOnly?: boolean;
}

const CategoryIcon: Record<BookingCategory, React.ReactNode> = {
  accommodation: <BedDouble className="w-3.5 h-3.5 text-[#00AA6C]" />,
  transport: <Car className="w-3.5 h-3.5 text-[#00AA6C]" />,
  'tours-safaris': <Compass className="w-3.5 h-3.5 text-[#00AA6C]" />,
  restaurants: <Utensils className="w-3.5 h-3.5 text-[#00AA6C]" />,
  adventure: <Mountain className="w-3.5 h-3.5 text-[#00AA6C]" />,
  wildlife: <Binoculars className="w-3.5 h-3.5 text-[#00AA6C]" />,
  attractions: <MapPin className="w-3.5 h-3.5 text-[#00AA6C]" />,
  culture: <Landmark className="w-3.5 h-3.5 text-[#00AA6C]" />,
  events: <Building2 className="w-3.5 h-3.5 text-[#00AA6C]" />,
  wellness: <Sparkles className="w-3.5 h-3.5 text-[#00AA6C]" />,
};

export const TripBillSidebar: React.FC<TripBillSidebarProps> = ({
  items,
  subtotal,
  promo,
  discountAmount,
  taxRatePercent,
  taxAmount,
  grandTotal,
  isCollapsed,
  isMobileOpen,
  onToggleCollapse,
  onCloseMobile,
  onOpenMobile,
  onUpdateQuantity,
  onRemoveItem,
  onApplyPromo,
  onRemovePromo,
  onChangeTaxRate,
  onClearTrip,
  onLoadSampleTrip,
  onProceedToCheckout,
  onOpenFullPlanner,
  drawerOnly = false,
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{
    ok: boolean;
    message: string;
  } | null>(null);

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;
    const res = onApplyPromo(promoInput.trim());
    setPromoFeedback(res);
    if (res.ok) {
      setPromoInput('');
    }
  };

  const renderBillBody = (isDrawer: boolean) => (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="px-5 py-4 border-b border-black/[0.08] flex items-center justify-between gap-3 bg-white shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded-full bg-[#34E0A1]/20 flex items-center justify-center shrink-0">
            <ReceiptText className="w-4 h-4 text-[#002B11]" />
          </div>
          <div className="min-w-0">
            <h2 className="text-base font-display font-bold text-[#002B11] leading-tight truncate">
              Your Trip Bill
            </h2>
            <p className="text-[11px] text-[#002B11]/60 tabular-nums">
              {items.length} {items.length === 1 ? 'booking item' : 'booking items'} across Zambia
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          {items.length > 0 && (
            <button
              type="button"
              onClick={onClearTrip}
              className="text-[11px] font-semibold text-[#002B11]/55 hover:text-red-600 px-2 py-1 rounded-md transition-colors cursor-pointer"
            >
              Clear
            </button>
          )}
          {isDrawer ? (
            <button
              type="button"
              onClick={onCloseMobile}
              aria-label="Close Trip Bill drawer"
              className="w-8 h-8 rounded-full bg-[#F2F2F2] flex items-center justify-center text-[#002B11] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Collapse Trip Bill sidebar"
              title="Collapse Trip Bill"
              className="w-8 h-8 rounded-full hover:bg-[#F2F2F2] flex items-center justify-center text-[#002B11]/70 cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Scrollable Itemized Breakdown */}
      <div className="flex-1 overflow-y-auto thin-scrollbar px-5 py-4 space-y-5">
        {items.length === 0 ? (
          <div className="py-8 px-4 text-center rounded-xl bg-[#F2F2F2]/70 border border-dashed border-black/15">
            <ReceiptText className="w-8 h-8 text-[#00AA6C] mx-auto mb-2.5" />
            <h3 className="text-sm font-display font-bold text-[#002B11]">
              Your Trip Bill is empty
            </h3>
            <p className="mt-1 text-xs text-[#002B11]/65 leading-relaxed">
              Add stays, transport, tours, dining, adventure, wildlife, attractions, culture, events, or wellness experiences into one live bill.
            </p>
            <button
              type="button"
              onClick={onLoadSampleTrip}
              className="mt-4 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-black/15 hover:border-[#00AA6C] text-xs font-semibold text-[#002B11] transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#00AA6C]" />
              Load Sample Livingstone Trip
            </button>
          </div>
        ) : (
          CATEGORY_ORDER.map((category) => {
            const groupItems = items.filter((i) => i.category === category);
            if (groupItems.length === 0) return null;

            return (
              <div key={category} className="space-y-2.5">
                <div className="flex items-center justify-between text-xs font-bold text-[#002B11]/70 pb-1 border-b border-black/[0.06]">
                  <span className="inline-flex items-center gap-1.5">
                    {CategoryIcon[category]}
                    {CATEGORY_LABELS[category]}
                  </span>
                  <span className="font-mono text-[11px] text-[#002B11]/55 tabular-nums">
                    ${groupItems
                      .reduce((sum, i) => sum + i.unitPrice * i.quantity, 0)
                      .toLocaleString()}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {groupItems.map((item) => {
                    const lineSubtotal = item.unitPrice * item.quantity;
                    return (
                      <div
                        key={item.cartItemId}
                        className="p-3 rounded-xl bg-[#F2F2F2]/75 border border-black/[0.05] space-y-2"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h4 className="text-[13px] font-bold text-[#002B11] leading-snug line-clamp-2">
                              {item.title}
                            </h4>
                            <p className="text-[11px] text-[#002B11]/65 mt-0.5 leading-snug">
                              {item.configurationSummary}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.cartItemId)}
                            aria-label={`Remove ${item.title}`}
                            className="p-1 rounded-md text-[#002B11]/45 hover:text-red-600 hover:bg-white transition-colors shrink-0 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between gap-2 pt-1">
                          {/* Quantity Adjuster */}
                          <div className="inline-flex items-center gap-1.5 bg-white rounded-full px-1.5 py-0.5 border border-black/10">
                            <button
                              type="button"
                              aria-label={`Decrease ${item.unitLabel} count`}
                              onClick={() =>
                                onUpdateQuantity(
                                  item.cartItemId,
                                  Math.max(1, item.quantity - 1)
                                )
                              }
                              className="w-6 h-6 rounded-full hover:bg-[#F2F2F2] flex items-center justify-center text-[#002B11] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="text-xs font-mono font-bold text-[#002B11] px-1 tabular-nums">
                              {item.quantity} {item.unitLabel}
                              {item.quantity > 1 ? 's' : ''}
                            </span>
                            <button
                              type="button"
                              aria-label={`Increase ${item.unitLabel} count`}
                              onClick={() =>
                                onUpdateQuantity(
                                  item.cartItemId,
                                  Math.min(250, item.quantity + 1)
                                )
                              }
                              className="w-6 h-6 rounded-full hover:bg-[#F2F2F2] flex items-center justify-center text-[#002B11] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Line-item Subtotal */}
                          <div className="text-right">
                            <span className="text-[11px] text-[#002B11]/50 mr-1.5 tabular-nums">
                              @${item.unitPrice}
                            </span>
                            <span className="text-sm font-display font-bold text-[#002B11] tabular-nums">
                              ${lineSubtotal.toLocaleString()}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Automatic Billing Engine Footer */}
      <div className="px-5 py-4 border-t border-black/[0.08] bg-[#FAFAFA] space-y-3.5 shrink-0">
        {/* Promo Code Input */}
        <div>
          {promo ? (
            <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-[#34E0A1]/18 border border-[#00AA6C]/35 text-xs">
              <div className="flex items-center gap-1.5 min-w-0">
                <Tag className="w-3.5 h-3.5 text-[#00AA6C] shrink-0" />
                <span className="font-mono font-bold text-[#002B11]">
                  {promo.code}
                </span>
                <span className="text-[#002B11]/75 truncate">
                  ({promo.label})
                </span>
              </div>
              <button
                type="button"
                onClick={() => {
                  onRemovePromo();
                  setPromoFeedback(null);
                }}
                className="text-[#002B11]/70 hover:text-[#002B11] font-semibold ml-2 cursor-pointer"
              >
                Remove
              </button>
            </div>
          ) : (
            <form onSubmit={handlePromoSubmit} className="space-y-1.5">
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={promoInput}
                  onChange={(e) => setPromoInput(e.target.value)}
                  placeholder="Promo code (try ZAMBIA10)"
                  aria-label="Promo code"
                  className="flex-1 min-w-0 px-3 py-2 rounded-xl bg-white border border-black/15 text-xs font-mono uppercase placeholder:normal-case placeholder:font-sans text-[#002B11] focus:outline-none focus:ring-2 focus:ring-[#00AA6C]"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-xl bg-[#002B11] hover:bg-[#003D18] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
                >
                  Apply
                </button>
              </div>
              {promoFeedback && (
                <p
                  className={`text-[11px] font-medium ${
                    promoFeedback.ok ? 'text-[#00AA6C]' : 'text-red-600'
                  }`}
                >
                  {promoFeedback.message}
                </p>
              )}
            </form>
          )}
        </div>

        {/* Totals Breakdown */}
        <div className="space-y-1.5 text-xs">
          <div className="flex items-center justify-between text-[#002B11]/75">
            <span>Trip Subtotal</span>
            <span className="font-mono font-semibold tabular-nums">
              ${subtotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          {discountAmount > 0 && (
            <div className="flex items-center justify-between text-[#00AA6C] font-semibold">
              <span>Promo Discount ({promo?.code})</span>
              <span className="font-mono tabular-nums">
                -${discountAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between text-[#002B11]/75">
            <label htmlFor={`tax-select-${isDrawer ? 'm' : 'd'}`} className="inline-flex items-center gap-1.5">
              <span>Taxes &amp; Tourism Levy</span>
              <select
                id={`tax-select-${isDrawer ? 'm' : 'd'}`}
                value={taxRatePercent}
                onChange={(e) => onChangeTaxRate(Number(e.target.value))}
                className="bg-white border border-black/15 rounded-md px-1.5 py-0.5 text-[11px] font-mono font-semibold text-[#002B11] focus:outline-none cursor-pointer"
              >
                <option value={0}>0%</option>
                <option value={10}>10% Levy</option>
                <option value={16}>16% VAT</option>
              </select>
            </label>
            <span className="font-mono font-semibold tabular-nums">
              ${taxAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>

          <div className="pt-2.5 mt-1 border-t border-black/10 flex items-baseline justify-between">
            <span className="text-sm font-display font-bold text-[#002B11]">
              Grand Total
            </span>
            <span className="text-2xl font-display font-extrabold text-[#002B11] tabular-nums">
              ${grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </span>
          </div>
        </div>

        <div className="space-y-2">
          {onOpenFullPlanner && (
            <button
              type="button"
              onClick={() => {
                onCloseMobile();
                onOpenFullPlanner();
              }}
              className="w-full py-2.5 px-4 rounded-full bg-[#002B11] hover:bg-[#003D18] text-white font-display font-bold text-xs transition-colors duration-150 cursor-pointer"
            >
              Open Full Trip Planner &amp; Budget
            </button>
          )}
          <button
            type="button"
            disabled={items.length === 0}
            onClick={onProceedToCheckout}
            className="w-full py-3 px-4 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] disabled:bg-[#E5E5E5] disabled:text-[#002B11]/40 text-[#002B11] hover:text-white font-display font-bold text-sm transition-colors duration-150 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#002B11]"
          >
            Submit Coordinated Booking Request
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sticky Sidebar (hidden when drawerOnly is active) */}
      {!drawerOnly &&
        (!isCollapsed ? (
          <aside
            id="trip-bill-sidebar"
            aria-label="Your Trip Bill"
            className="no-print hidden lg:flex flex-col w-[380px] xl:w-[400px] shrink-0 sticky top-20 max-h-[calc(100vh-6rem)] bg-white rounded-2xl border border-black/[0.09] shadow-sm overflow-hidden"
          >
            {renderBillBody(false)}
          </aside>
        ) : (
          <aside className="no-print hidden lg:flex flex-col shrink-0 sticky top-20 h-fit">
            <button
              type="button"
              onClick={onToggleCollapse}
              className="flex items-center gap-2.5 px-4 py-3.5 rounded-2xl bg-[#002B11] text-white shadow-md hover:bg-[#003D18] transition-colors cursor-pointer"
            >
              <ReceiptText className="w-4 h-4 text-[#34E0A1]" />
              <div className="text-left">
                <div className="text-xs font-bold leading-none">Trip Bill</div>
                <div className="text-[11px] font-mono text-[#34E0A1] mt-1 tabular-nums">
                  {items.length} items · ${grandTotal.toLocaleString(undefined, { maximumFractionDigits: 0 })}
                </div>
              </div>
              <ChevronDown className="w-4 h-4 -rotate-90 text-white/70 ml-1" />
            </button>
          </aside>
        ))}

      {/* Mobile Compact Floating Bottom Bar (<= 15% viewport height) */}
      <div className="no-print lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#002B11] text-white border-t border-white/10 px-4 py-2.5 shadow-xl">
        <div className="max-w-xl mx-auto flex items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="text-[11px] text-[#34E0A1] font-semibold">
              Your Trip Bill · {items.length} {items.length === 1 ? 'item' : 'items'}
            </div>
            <div className="text-lg font-display font-extrabold tabular-nums leading-tight">
              ${grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenMobile}
            className="px-4 py-2 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] font-display font-bold text-xs whitespace-nowrap shrink-0 cursor-pointer"
          >
            {items.length > 0 ? 'View Bill & Book' : 'Open Trip Bill'}
          </button>
        </div>
      </div>

      {/* Slide-Over Drawer (always on mobile; also on desktop when drawerOnly is active) */}
      {isMobileOpen && (
        <div
          className={`no-print ${
            drawerOnly ? '' : 'lg:hidden'
          } fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end`}
          role="dialog"
          aria-modal="true"
          aria-label="Your Trip Bill"
          onClick={(e) => {
            if (e.target === e.currentTarget) onCloseMobile();
          }}
        >
          <div className="w-full max-w-md bg-white h-full shadow-2xl overflow-hidden flex flex-col">
            {renderBillBody(true)}
          </div>
        </div>
      )}
    </>
  );
};
