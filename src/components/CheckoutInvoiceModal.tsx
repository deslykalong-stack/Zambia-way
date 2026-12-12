import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Mail,
  Phone,
  Printer,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { CATEGORY_LABELS, CATEGORY_ORDER } from '../data/catalog';
import {
  CoordinatedBookingRequest,
  CustomTripExpense,
  PromoCodeState,
  TravelerDetails,
  TripItem,
} from '../types/booking';

interface CheckoutInvoiceModalProps {
  isOpen: boolean;
  items: TripItem[];
  customExpenses?: CustomTripExpense[];
  subtotal: number;
  promo: PromoCodeState | null;
  discountAmount: number;
  taxRatePercent: number;
  taxAmount: number;
  grandTotal: number;
  defaultTraveler?: {
    fullName: string;
    email: string;
  } | null;
  onClose: () => void;
  onSubmitBookingRequest: (traveler: TravelerDetails) => CoordinatedBookingRequest;
  onOpenBookingsDashboard: () => void;
  onCompleteNewTrip: () => void;
}

export const CheckoutInvoiceModal: React.FC<CheckoutInvoiceModalProps> = ({
  isOpen,
  items,
  customExpenses = [],
  subtotal,
  promo,
  discountAmount,
  taxRatePercent,
  taxAmount,
  grandTotal,
  defaultTraveler,
  onClose,
  onSubmitBookingRequest,
  onOpenBookingsDashboard,
  onCompleteNewTrip,
}) => {
  const [traveler, setTraveler] = useState<TravelerDetails>({
    fullName: defaultTraveler?.fullName || '',
    email: defaultTraveler?.email || '',
    phone: '',
    flightOrNotes: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof TravelerDetails, string>>>({});
  const [submittedRequest, setSubmittedRequest] =
    useState<CoordinatedBookingRequest | null>(null);

  useEffect(() => {
    if (!isOpen || !defaultTraveler) return;
    setTraveler((prev) => ({
      ...prev,
      fullName: prev.fullName || defaultTraveler.fullName,
      email: prev.email || defaultTraveler.email,
    }));
  }, [isOpen, defaultTraveler]);

  if (!isOpen) return null;

  const validateAndSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Partial<Record<keyof TravelerDetails, string>> = {};
    if (!traveler.fullName.trim()) {
      nextErrors.fullName = 'Please enter the primary traveler’s full name.';
    }
    if (!traveler.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(traveler.email.trim())) {
      nextErrors.email = 'Please enter a valid email address for your booking request.';
    }
    if (!traveler.phone.trim() || traveler.phone.trim().length < 7) {
      nextErrors.phone = 'Please enter a contact phone or WhatsApp number.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const created = onSubmitBookingRequest({
      fullName: traveler.fullName.trim(),
      email: traveler.email.trim(),
      phone: traveler.phone.trim(),
      flightOrNotes: traveler.flightOrNotes.trim(),
    });
    setSubmittedRequest(created);
  };

  const handleCloseModal = () => {
    setSubmittedRequest(null);
    onClose();
  };

  const handlePrintInvoice = () => {
    window.print();
  };

  const handleFinishAndReset = () => {
    setSubmittedRequest(null);
    setTraveler({ fullName: '', email: '', phone: '', flightOrNotes: '' });
    onCompleteNewTrip();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-3 sm:p-6 overflow-y-auto print-only-container"
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-modal-title"
    >
      <div className="bg-white rounded-2xl shadow-2xl border border-black/10 w-full max-w-3xl max-h-[92vh] overflow-hidden flex flex-col print-only-container">
        {/* Modal Header (hidden on print) */}
        <div className="no-print px-6 py-4 border-b border-black/[0.08] flex items-center justify-between gap-4 bg-white">
          <div>
            <h2
              id="checkout-modal-title"
              className="text-lg sm:text-xl font-display font-bold text-[#002B11]"
            >
              {submittedRequest
                ? 'Coordinated Booking Request Submitted'
                : 'Submit Coordinated Trip Booking Request'}
            </h2>
            <p className="text-xs text-[#002B11]/60">
              {submittedRequest
                ? `Request Ref ${submittedRequest.requestRef} · Track supplier confirmations & quotes in My Bookings`
                : 'ZambiaWay forwards your itemized Trip Bill to each supplier for confirmation and final quotation'}
            </p>
          </div>

          <button
            type="button"
            onClick={handleCloseModal}
            aria-label="Close modal"
            className="w-9 h-9 rounded-full bg-[#F2F2F2] hover:bg-[#E5E5E5] flex items-center justify-center text-[#002B11] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto thin-scrollbar p-6 sm:p-8 print-only-container">
          {!submittedRequest ? (
            /* STEP 1: Traveler Form + Compact Bill Summary */
            <form onSubmit={validateAndSubmit} className="space-y-6" noValidate>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                {/* Traveler Form */}
                <div className="md:col-span-7 space-y-4">
                  <h3 className="text-sm font-display font-bold text-[#002B11]">
                    Lead Traveler Details
                  </h3>

                  <div>
                    <label
                      htmlFor="traveler-name"
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#002B11] mb-1.5"
                    >
                      <User className="w-3.5 h-3.5 text-[#00AA6C]" />
                      Full Name *
                    </label>
                    <input
                      id="traveler-name"
                      type="text"
                      value={traveler.fullName}
                      onChange={(e) =>
                        setTraveler((prev) => ({ ...prev, fullName: e.target.value }))
                      }
                      placeholder="e.g., Thandiwe Banda"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-sm text-[#002B11] focus:outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="traveler-email"
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#002B11] mb-1.5"
                    >
                      <Mail className="w-3.5 h-3.5 text-[#00AA6C]" />
                      Email Address *
                    </label>
                    <input
                      id="traveler-email"
                      type="email"
                      value={traveler.email}
                      onChange={(e) =>
                        setTraveler((prev) => ({ ...prev, email: e.target.value }))
                      }
                      placeholder="you@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-sm text-[#002B11] focus:outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="traveler-phone"
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#002B11] mb-1.5"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#00AA6C]" />
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="traveler-phone"
                      type="tel"
                      value={traveler.phone}
                      onChange={(e) =>
                        setTraveler((prev) => ({ ...prev, phone: e.target.value }))
                      }
                      placeholder="+260 97 123 4567"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-sm text-[#002B11] focus:outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="traveler-notes"
                      className="block text-xs font-semibold text-[#002B11] mb-1.5"
                    >
                      Arrival Flight Number, Conference Organization, or Notes (Optional)
                    </label>
                    <textarea
                      id="traveler-notes"
                      rows={2}
                      value={traveler.flightOrNotes}
                      onChange={(e) =>
                        setTraveler((prev) => ({
                          ...prev,
                          flightOrNotes: e.target.value,
                        }))
                      }
                      placeholder="e.g., Proflight Z0-402 arriving 11:30 at LVI; vegetarian preference"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-sm text-[#002B11] focus:outline-none focus:ring-2 focus:ring-[#00AA6C]"
                    />
                  </div>
                </div>

                {/* Order Summary Box */}
                <div className="md:col-span-5 p-4 sm:p-5 rounded-2xl bg-[#F2F2F2]/80 border border-black/[0.07] h-fit space-y-4">
                  <h3 className="text-sm font-display font-bold text-[#002B11]">
                    Unified Bill Summary
                  </h3>

                  <div className="space-y-2 max-h-52 overflow-y-auto thin-scrollbar pr-1">
                    {items.map((item) => (
                      <div
                        key={item.cartItemId}
                        className="flex items-start justify-between gap-2 text-xs pb-2 border-b border-black/[0.06] last:border-b-0"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-[#002B11] truncate">
                            {item.title}
                          </div>
                          <div className="text-[11px] text-[#002B11]/60">
                            {item.quantity} {item.unitLabel}
                            {item.quantity > 1 ? 's' : ''} · {item.selectedDate}
                          </div>
                        </div>
                        <span className="font-mono font-bold text-[#002B11] tabular-nums shrink-0">
                          ${(item.unitPrice * item.quantity).toLocaleString()}
                        </span>
                      </div>
                    ))}
                    {customExpenses.map((exp) => (
                      <div
                        key={exp.id}
                        className="flex items-start justify-between gap-2 text-xs pb-2 border-b border-black/[0.06] last:border-b-0"
                      >
                        <div className="min-w-0">
                          <div className="font-semibold text-[#002B11] truncate">
                            {exp.title}
                          </div>
                          <div className="text-[11px] text-[#002B11]/60">
                            {exp.categoryLabel} · {exp.quantity}x
                          </div>
                        </div>
                        <span className="font-mono font-bold text-[#002B11] tabular-nums shrink-0">
                          ${(exp.unitPrice * exp.quantity).toLocaleString()}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-3 border-t border-black/10 space-y-1.5 text-xs">
                    <div className="flex justify-between text-[#002B11]/75">
                      <span>Estimated Subtotal</span>
                      <span className="font-mono tabular-nums">${subtotal.toFixed(2)}</span>
                    </div>
                    {discountAmount > 0 && (
                      <div className="flex justify-between text-[#00AA6C] font-semibold">
                        <span>Promo ({promo?.code})</span>
                        <span className="font-mono tabular-nums">
                          -${discountAmount.toFixed(2)}
                        </span>
                      </div>
                    )}
                    <div className="flex justify-between text-[#002B11]/75">
                      <span>Taxes &amp; Tourism Levy ({taxRatePercent}%)</span>
                      <span className="font-mono tabular-nums">${taxAmount.toFixed(2)}</span>
                    </div>
                    <div className="pt-2 border-t border-black/10 flex items-baseline justify-between">
                      <span className="text-sm font-display font-bold text-[#002B11]">
                        Estimated Total
                      </span>
                      <span className="text-xl font-display font-extrabold text-[#002B11] tabular-nums">
                        ${grandTotal.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-black/[0.08] flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-[#002B11]/65">
                  <ShieldCheck className="w-4 h-4 text-[#00AA6C]" />
                  Request submitted for supplier confirmation &amp; final quotation
                </span>

                <div className="flex items-center gap-2.5 ml-auto">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="px-4 py-2.5 rounded-full text-xs font-semibold text-[#002B11] hover:bg-[#F2F2F2] cursor-pointer"
                  >
                    Back to Trip Bill
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-3 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white font-display font-bold text-sm transition-colors cursor-pointer"
                  >
                    Submit Coordinated Booking Request
                  </button>
                </div>
              </div>
            </form>
          ) : (
            /* STEP 2: Coordinated Booking Request Submitted Summary */
            <div className="space-y-6">
              {/* Official Request Masthead */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-5 border-b-2 border-[#002B11]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="w-7 h-7 rounded-full bg-[#34E0A1] flex items-center justify-center">
                      <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                        <circle cx="8.5" cy="11" r="2.75" fill="#002B11" />
                        <circle cx="15.5" cy="11" r="2.75" fill="#002B11" />
                        <path d="M12 14.5L9.8 17.5H14.2L12 14.5Z" fill="#002B11" />
                      </svg>
                    </span>
                    <span className="text-xl font-display font-extrabold text-[#002B11]">
                      ZambiaWay
                    </span>
                  </div>
                  <p className="text-xs text-[#002B11]/65 mt-1">
                    Coordinated Booking Request · {submittedRequest.tripMeta.startingLocation} →{' '}
                    {submittedRequest.tripMeta.destination}
                  </p>
                </div>

                <div className="sm:text-right">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-full">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{submittedRequest.overallStatus}</span>
                  </div>
                  <div className="text-base font-mono font-bold text-[#002B11] mt-1 tabular-nums">
                    Ref: {submittedRequest.requestRef}
                  </div>
                  <div className="text-[11px] text-[#002B11]/60">
                    Submitted: {submittedRequest.submittedAt}
                  </div>
                </div>
              </div>

              {/* Traveler Information Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-xl bg-[#F2F2F2]/75 border border-black/[0.06] text-xs">
                <div>
                  <span className="block text-[11px] font-semibold text-[#002B11]/55">
                    Lead Traveler
                  </span>
                  <span className="font-bold text-[#002B11] text-sm">
                    {submittedRequest.traveler.fullName}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold text-[#002B11]/55">
                    Coordination Email
                  </span>
                  <span className="font-semibold text-[#002B11]">
                    {submittedRequest.traveler.email}
                  </span>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold text-[#002B11]/55">
                    Contact Phone
                  </span>
                  <span className="font-semibold text-[#002B11] tabular-nums">
                    {submittedRequest.traveler.phone}
                  </span>
                </div>
                {submittedRequest.traveler.flightOrNotes && (
                  <div className="sm:col-span-3 pt-2 border-t border-black/[0.06]">
                    <span className="text-[11px] font-semibold text-[#002B11]/55 mr-1.5">
                      Itinerary Notes:
                    </span>
                    <span className="text-[#002B11]/85">
                      {submittedRequest.traveler.flightOrNotes}
                    </span>
                  </div>
                )}
              </div>

              {/* Itemized Per-Supplier Requests Table */}
              <div className="space-y-4">
                <h3 className="text-sm font-display font-bold text-[#002B11]">
                  Itemized Supplier Requests ({submittedRequest.supplierItems.length})
                </h3>

                <div className="border border-black/10 rounded-xl overflow-hidden">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="bg-[#F2F2F2] text-[#002B11]/70 border-b border-black/10">
                        <th className="py-2.5 px-3.5 font-semibold">Supplier &amp; Service</th>
                        <th className="py-2.5 px-3 font-semibold">City</th>
                        <th className="py-2.5 px-3 font-semibold">Stage</th>
                        <th className="py-2.5 px-3.5 font-semibold text-right">Est. Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-black/[0.06]">
                      {CATEGORY_ORDER.map((category) => {
                        const group = submittedRequest.supplierItems.filter(
                          (item) => item.category === category
                        );
                        if (group.length === 0) return null;

                        return (
                          <React.Fragment key={category}>
                            <tr className="bg-[#FAFAFA]">
                              <td
                                colSpan={4}
                                className="py-1.5 px-3.5 text-[11px] font-bold text-[#00AA6C] uppercase tracking-wider"
                              >
                                {CATEGORY_LABELS[category]}
                              </td>
                            </tr>
                            {group.map((item) => (
                              <tr key={item.id}>
                                <td className="py-2.5 px-3.5">
                                  <div className="font-bold text-[#002B11]">
                                    {item.title}
                                  </div>
                                  <div className="text-[11px] text-[#002B11]/60">
                                    {item.supplierReference} · {item.quantity}{' '}
                                    {item.unitLabel}
                                    {item.quantity > 1 ? 's' : ''} · {item.configurationSummary}
                                  </div>
                                </td>
                                <td className="py-2.5 px-3 text-[#002B11]/75 whitespace-nowrap">
                                  {item.city}
                                </td>
                                <td className="py-2.5 px-3 whitespace-nowrap">
                                  <span className="px-2 py-0.5 rounded-full bg-[#F2F2F2] text-[10px] font-bold text-[#002B11]">
                                    {item.bookingStatus}
                                  </span>
                                </td>
                                <td className="py-2.5 px-3.5 text-right font-mono font-bold tabular-nums text-[#002B11] whitespace-nowrap">
                                  ${item.estimatedAmount.toLocaleString(undefined, {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                  })}
                                </td>
                              </tr>
                            ))}
                          </React.Fragment>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Financial Summary Box */}
              <div className="flex justify-end">
                <div className="w-full sm:w-80 space-y-2 text-xs p-4 rounded-xl bg-[#F2F2F2]/70 border border-black/[0.08]">
                  {submittedRequest.discountAmount > 0 && (
                    <div className="flex justify-between text-[#00AA6C] font-semibold">
                      <span>Promo ({submittedRequest.promoCodeApplied})</span>
                      <span className="font-mono tabular-nums">
                        -${submittedRequest.discountAmount.toFixed(2)}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#002B11]/75">
                    <span>
                      Taxes &amp; Tourism Levy ({submittedRequest.taxRatePercent}%)
                    </span>
                    <span className="font-mono font-semibold tabular-nums">
                      ${submittedRequest.taxAmount.toFixed(2)}
                    </span>
                  </div>
                  <div className="pt-2.5 border-t border-black/15 flex items-baseline justify-between">
                    <span className="text-sm font-display font-bold text-[#002B11]">
                      Estimated Total
                    </span>
                    <span className="text-xl font-display font-extrabold text-[#002B11] tabular-nums">
                      ${submittedRequest.estimatedTotal.toLocaleString(undefined, {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                      })}
                    </span>
                  </div>
                  <div className="flex justify-between text-[11px] text-[#002B11]/65 pt-1">
                    <span>Amount Paid So Far</span>
                    <span className="font-mono font-bold text-[#002B11] tabular-nums">
                      $0.00 (Pay once supplier quote is ready)
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons (hidden on print) */}
              <div className="no-print pt-4 border-t border-black/[0.08] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={handleFinishAndReset}
                  className="px-4 py-2.5 rounded-full text-xs font-semibold text-[#002B11]/75 hover:bg-[#F2F2F2] cursor-pointer"
                >
                  Clear &amp; Start New Trip
                </button>

                <div className="flex flex-wrap items-center gap-2.5 ml-auto">
                  <button
                    type="button"
                    onClick={handlePrintInvoice}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-black/15 text-xs font-bold text-[#002B11] hover:bg-[#F2F2F2] cursor-pointer"
                  >
                    <Printer className="w-4 h-4 text-[#00AA6C]" />
                    <span>Print Request</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      handleCloseModal();
                      onOpenBookingsDashboard();
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white text-xs sm:text-sm font-display font-bold transition-colors cursor-pointer"
                  >
                    <span>Track in My Bookings</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
