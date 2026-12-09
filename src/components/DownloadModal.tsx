import React from 'react';
import {
  CheckCircle2,
  Download,
  FileText,
  Printer,
  ReceiptText,
  Sparkles,
  X,
} from 'lucide-react';
import { CATEGORY_LABELS } from '../data/catalog';
import { PromoCodeState, TripItem } from '../types/booking';

interface DownloadModalProps {
  isOpen: boolean;
  items: TripItem[];
  subtotal: number;
  promo: PromoCodeState | null;
  discountAmount: number;
  taxRatePercent: number;
  taxAmount: number;
  grandTotal: number;
  travelerName?: string | null;
  onClose: () => void;
  onLoadSampleTrip: () => void;
  onOpenCheckout: () => void;
  onNotify: (message: string) => void;
}

const triggerTextFileDownload = (filename: string, content: string) => {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
};

export const DownloadModal: React.FC<DownloadModalProps> = ({
  isOpen,
  items,
  subtotal,
  promo,
  discountAmount,
  taxRatePercent,
  taxAmount,
  grandTotal,
  travelerName,
  onClose,
  onLoadSampleTrip,
  onOpenCheckout,
  onNotify,
}) => {
  if (!isOpen) return null;

  const handleDownloadItinerary = () => {
    if (items.length === 0) return;

    const lines: string[] = [
      'ZAMBIAWAY — TRIP ITINERARY & QUOTE SUMMARY',
      '==========================================',
      travelerName ? `Traveler: ${travelerName}` : 'Traveler: Guest Itinerary',
      `Generated: ${new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })}`,
      '',
      `ITEMS (${items.length})`,
      '------------------------------------------',
    ];

    items.forEach((item, idx) => {
      const lineTotal = item.unitPrice * item.quantity;
      lines.push(
        `${idx + 1}. ${item.title} (${CATEGORY_LABELS[item.category]} · ${item.city})`
      );
      lines.push(`   ${item.configurationSummary}`);
      lines.push(
        `   $${item.unitPrice.toLocaleString()} × ${item.quantity} ${item.unitLabel}${
          item.quantity > 1 ? 's' : ''
        } = $${lineTotal.toLocaleString()}`
      );
      lines.push('');
    });

    lines.push('SUMMARY');
    lines.push('------------------------------------------');
    lines.push(`Subtotal: $${subtotal.toLocaleString()}`);
    if (promo && discountAmount > 0) {
      lines.push(`Promo (${promo.code}): -$${discountAmount.toLocaleString()}`);
    }
    lines.push(`Taxes & Park Levies (${taxRatePercent}%): $${taxAmount.toLocaleString()}`);
    lines.push(`Estimated Grand Total: $${grandTotal.toLocaleString()} USD`);
    lines.push('');
    lines.push('Note: Confirm final dates & availability with operators prior to travel.');

    triggerTextFileDownload('zambiaway-trip-itinerary.txt', lines.join('\n'));
    onNotify('Downloaded ZambiaWay Trip Itinerary (.txt)');
    onClose();
  };

  const handleDownloadTravelGuide = () => {
    const guide = [
      'ZAMBIAWAY — QUICK TRAVEL & SAFARI GUIDE',
      '=======================================',
      '',
      'KEY DESTINATIONS',
      '- Livingstone & Victoria Falls: Peak flow Mar–Jun; Devil’s Pool Aug–Jan.',
      '- South Luangwa National Park: Renowned walking safaris & leopard sightings (Jul–Oct peak dry season).',
      '- Lower Zambezi National Park: Canoeing, tiger fishing & riverfront camps.',
      '- Lusaka: Capital hub (Kenneth Kaunda Intl Airport - LUN), dining & business stays.',
      '- Copperbelt (Ndola & Kitwe): Commercial & regional transit gateways.',
      '',
      'TRAVEL SEASONS',
      '- Dry Winter / Peak Safari: May–October (cool mornings, clear wildlife viewing).',
      '- Emerald / Green Season: November–April (lush landscapes, birding, boat safaris).',
      '',
      'CURRENCY & TIPS',
      '- Local currency: Zambian Kwacha (ZMW); USD widely quoted for safaris & lodges.',
      '- Promo codes on ZambiaWay Trip Bill: ZAMBIA10 (10% off) or VICTORIA50 ($50 off).',
    ].join('\n');

    triggerTextFileDownload('zambiaway-travel-guide.txt', guide);
    onNotify('Downloaded ZambiaWay Quick Travel Guide (.txt)');
    onClose();
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Download Trip Itinerary and Guide"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl border border-black/10">
        <div className="px-6 py-4 border-b border-black/[0.08] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-full bg-[#EDF8F3] text-[#00AA6C] flex items-center justify-center shrink-0">
              <Download className="w-4 h-4" />
            </span>
            <div>
              <h2 className="text-lg font-display font-extrabold text-[#002B11]">
                Download &amp; Export
              </h2>
              <p className="text-xs text-[#002B11]/65">
                Save your ZambiaWay itinerary or travel guide offline
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close download modal"
            className="w-9 h-9 rounded-full bg-[#F2F2F2] hover:bg-[#E5ECE7] flex items-center justify-center text-[#002B11] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-3">
          {items.length > 0 ? (
            <>
              <button
                type="button"
                onClick={handleDownloadItinerary}
                className="w-full p-4 rounded-xl bg-[#002B11] hover:bg-[#003D18] text-white text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <ReceiptText className="w-5 h-5 text-[#34E0A1] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-display font-bold">
                      Download Trip Bill Summary (.txt)
                    </div>
                    <div className="text-xs text-white/75 tabular-nums">
                      {items.length} {items.length === 1 ? 'item' : 'items'} · Total $
                      {grandTotal.toLocaleString()}
                    </div>
                  </div>
                </div>
                <Download className="w-4 h-4 text-[#34E0A1] shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenCheckout();
                }}
                className="w-full p-4 rounded-xl border border-black/10 bg-[#F6F8F6] hover:bg-[#EDF8F3] text-[#002B11] text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Printer className="w-5 h-5 text-[#00AA6C] shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-display font-bold">
                      Print / Save Official PDF Quote
                    </div>
                    <div className="text-xs text-[#002B11]/65">
                      Open itemized invoice &amp; print dialog
                    </div>
                  </div>
                </div>
                <CheckCircle2 className="w-4 h-4 text-[#00AA6C] shrink-0" />
              </button>
            </>
          ) : (
            <div className="p-4 rounded-xl bg-[#F6F8F6] border border-black/[0.06] space-y-2.5">
              <div className="text-xs font-bold text-[#002B11]">
                Your Trip Bill currently has 0 items
              </div>
              <p className="text-xs text-[#002B11]/65 leading-relaxed">
                Add lodges, transport, safaris, or dining to download a custom Trip Bill quote, or load a sample Livingstone circuit first.
              </p>
              <button
                type="button"
                onClick={() => {
                  onLoadSampleTrip();
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-white border border-black/15 hover:border-[#00AA6C] text-xs font-bold text-[#002B11] transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#00AA6C]" />
                Load Sample Livingstone Trip
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={handleDownloadTravelGuide}
            className="w-full p-4 rounded-xl border border-black/10 bg-white hover:bg-[#F6F8F6] text-[#002B11] text-left flex items-center justify-between gap-3 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-3 min-w-0">
              <FileText className="w-5 h-5 text-[#00AA6C] shrink-0" />
              <div className="min-w-0">
                <div className="text-sm font-display font-bold">
                  Download Zambia Quick Travel Guide (.txt)
                </div>
                <div className="text-xs text-[#002B11]/65">
                  Destinations, safari seasons &amp; regional tips offline
                </div>
              </div>
            </div>
            <Download className="w-4 h-4 text-[#002B11]/60 shrink-0" />
          </button>
        </div>
      </div>
    </div>
  );
};
