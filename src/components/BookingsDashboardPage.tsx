import React, { useMemo, useState } from 'react';
import {
  BedDouble,
  CalendarCheck,
  Car,
  CheckCircle2,
  Clock,
  Compass,
  CreditCard,
  Headphones,
  Home,
  Mail,
  MapPin,
  Phone,
  Printer,
  ReceiptText,
  Send,
  ShieldCheck,
  Utensils,
  XCircle,
} from 'lucide-react';
import {
  BookingWorkflowStatus,
  CoordinatedBookingRequest,
  PillarBookingGroup,
  SupplierBookingItem,
} from '../types/booking';

export type BookingsDashboardSection =
  | 'all'
  | PillarBookingGroup
  | 'assistance';

interface BookingsDashboardPageProps {
  initialSection?: BookingsDashboardSection;
  bookingRequests: CoordinatedBookingRequest[];
  onUpdateSupplierItem: (
    requestRef: string,
    itemId: string,
    patch: Partial<SupplierBookingItem>
  ) => void;
  onSendAllToSuppliers: (requestRef: string) => void;
  onRecordFullPayment: (requestRef: string) => void;
  onOpenTripPlanner: () => void;
  onLoadSampleTripAndOpenCheckout: () => void;
  onNotify: (message: string) => void;
  onNavigateHome: () => void;
}

const WORKFLOW_STATUS_STYLES: Record<BookingWorkflowStatus, string> = {
  'Request Submitted': 'bg-[#F2F2F2] text-[#002B11] border-black/10',
  'Awaiting Supplier Confirmation':
    'bg-amber-50 text-amber-900 border-amber-200',
  'Quotation Ready': 'bg-sky-50 text-sky-900 border-sky-200',
  'Awaiting Customer Payment':
    'bg-orange-50 text-orange-900 border-orange-200',
  'Payment Received': 'bg-teal-50 text-teal-900 border-teal-200',
  'Booking Confirmed': 'bg-[#EDF8F3] text-[#00AA6C] border-[#00AA6C]/30',
  'Booking Cancelled': 'bg-rose-50 text-rose-800 border-rose-200',
};

const ALL_7_STATUSES: BookingWorkflowStatus[] = [
  'Request Submitted',
  'Awaiting Supplier Confirmation',
  'Quotation Ready',
  'Awaiting Customer Payment',
  'Payment Received',
  'Booking Confirmed',
  'Booking Cancelled',
];

const GROUP_META: Record<
  PillarBookingGroup,
  { label: string; icon: React.ComponentType<{ className?: string }> }
> = {
  accommodation: { label: 'Accommodation Bookings', icon: BedDouble },
  transport: { label: 'Transport Bookings', icon: Car },
  'tours-safaris': { label: 'Safari & Tour Bookings', icon: Compass },
  restaurants: { label: 'Restaurant Reservations', icon: Utensils },
};

export const BookingsDashboardPage: React.FC<BookingsDashboardPageProps> = ({
  initialSection = 'all',
  bookingRequests,
  onUpdateSupplierItem,
  onSendAllToSuppliers,
  onRecordFullPayment,
  onOpenTripPlanner,
  onLoadSampleTripAndOpenCheckout,
  onNotify,
  onNavigateHome,
}) => {
  const [activeTab, setActiveTab] =
    useState<BookingsDashboardSection>(initialSection);
  const [selectedRequestRef, setSelectedRequestRef] = useState<string>(
    bookingRequests[0]?.requestRef || ''
  );
  const [quoteDrafts, setQuoteDrafts] = useState<Record<string, string>>({});

  // Assistance Desk State
  const [assistTopic, setAssistTopic] = useState('Supplier Confirmation Follow-up');
  const [assistMessage, setAssistMessage] = useState('');
  const [assistTickets, setAssistTickets] = useState<
    { id: string; topic: string; ref: string; message: string; sentAt: string }[]
  >([]);

  const activeRequest = useMemo(() => {
    if (bookingRequests.length === 0) return null;
    return (
      bookingRequests.find((r) => r.requestRef === selectedRequestRef) ||
      bookingRequests[0]
    );
  }, [bookingRequests, selectedRequestRef]);

  const filteredSupplierItems = useMemo(() => {
    if (!activeRequest) return [];
    if (activeTab === 'all' || activeTab === 'assistance') {
      return activeRequest.supplierItems;
    }
    return activeRequest.supplierItems.filter(
      (item) => item.pillarBookingGroup === activeTab
    );
  }, [activeRequest, activeTab]);

  const handleSubmitAssistance = (e: React.FormEvent) => {
    e.preventDefault();
    if (!assistMessage.trim()) {
      onNotify('Please describe how our Lusaka & Livingstone desk can assist.');
      return;
    }
    const ticketId = `AST-${Math.floor(1000 + Math.random() * 9000)}`;
    setAssistTickets((prev) => [
      {
        id: ticketId,
        topic: assistTopic,
        ref: activeRequest?.requestRef || 'General Trip',
        message: assistMessage.trim(),
        sentAt: new Date().toLocaleTimeString([], {
          hour: '2-digit',
          minute: '2-digit',
        }),
      },
      ...prev,
    ]);
    setAssistMessage('');
    onNotify(`Booking assistance ticket ${ticketId} logged with ZambiaWay desk`);
  };

  const tabs: { id: BookingsDashboardSection; label: string }[] = [
    { id: 'all', label: 'My Bookings (All)' },
    { id: 'accommodation', label: 'Accommodation Bookings' },
    { id: 'transport', label: 'Transport Bookings' },
    { id: 'tours-safaris', label: 'Safari & Tour Bookings' },
    { id: 'restaurants', label: 'Restaurant Reservations' },
    { id: 'assistance', label: 'Booking Assistance' },
  ];

  return (
    <div className="bg-white min-h-screen pb-24 lg:pb-16">
      {/* Breadcrumb */}
      <div className="no-print border-b border-black/[0.07] bg-[#F8FAF8]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-2 text-xs font-medium text-[#002B11]/65"
          >
            <button
              type="button"
              onClick={onNavigateHome}
              className="inline-flex items-center gap-1 hover:text-[#002B11] transition-colors cursor-pointer"
            >
              <Home className="w-3.5 h-3.5 text-[#00AA6C]" />
              <span>ZambiaWay</span>
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-bold text-[#002B11]">
              Book Your Trip — Coordinated Reservations
            </span>
          </nav>

          <button
            type="button"
            onClick={onOpenTripPlanner}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white border border-black/15 hover:border-[#00AA6C] text-xs font-bold text-[#002B11] cursor-pointer"
          >
            <ReceiptText className="w-3.5 h-3.5 text-[#00AA6C]" />
            <span>Open Trip Bill Workspace</span>
          </button>
        </div>
      </div>

      {/* Header */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-6">
        <div className="rounded-2xl bg-[#002B11] text-white p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-1.5 max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-widest text-[#34E0A1]">
              Pillar Three · Coordinated Booking &amp; Supplier Desk
            </div>
            <h1 className="text-2xl sm:text-4xl font-display font-extrabold tracking-tight">
              Book Your Trip &amp; Track Reservations
            </h1>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              Every Trip Bill submitted generates one coordinated booking request split into supplier-level confirmations across hotels, transfers, safaris, and dining—tracking quotes, payments, and final confirmation in one place.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {bookingRequests.map((req) => (
              <button
                key={req.requestRef}
                type="button"
                onClick={() => setSelectedRequestRef(req.requestRef)}
                className={`px-3.5 py-2 rounded-full text-xs font-mono font-bold transition-colors cursor-pointer ${
                  activeRequest?.requestRef === req.requestRef
                    ? 'bg-[#34E0A1] text-[#002B11]'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                {req.requestRef}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Pillar Three Sub-navigation Tabs */}
      <div className="no-print border-y border-black/[0.08] bg-white sticky top-16 z-20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
          {tabs.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#002B11] text-white'
                    : 'bg-[#F2F2F2] hover:bg-[#E5ECE7] text-[#002B11]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Body */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        {activeTab === 'assistance' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-2xl border border-black/[0.08] bg-white p-6 space-y-4">
              <h2 className="text-xl font-display font-extrabold text-[#002B11] flex items-center gap-2">
                <Headphones className="w-5 h-5 text-[#00AA6C]" />
                <span>ZambiaWay Booking Assistance Desk</span>
              </h2>
              <p className="text-xs sm:text-sm text-[#002B11]/70">
                Need help confirming supplier tariffs, modifying arrival times, or coordinating multi-province flights and safari lodges? Send a request to our coordination team.
              </p>

              <form onSubmit={handleSubmitAssistance} className="space-y-4">
                <label className="block">
                  <span className="block text-xs font-bold text-[#002B11] mb-1">
                    Assistance Topic
                  </span>
                  <select
                    value={assistTopic}
                    onChange={(e) => setAssistTopic(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-xs font-semibold text-[#002B11] bg-white"
                  >
                    <option value="Supplier Confirmation Follow-up">
                      Supplier Confirmation Follow-up
                    </option>
                    <option value="Date or Guest Modification">
                      Date or Guest Modification
                    </option>
                    <option value="Custom Quote / Group Tariff">
                      Custom Quote / Group Tariff
                    </option>
                    <option value="Payment & Deposit Inquiry">
                      Payment &amp; Deposit Inquiry
                    </option>
                  </select>
                </label>

                <label className="block">
                  <span className="block text-xs font-bold text-[#002B11] mb-1">
                    Message for Coordinator
                  </span>
                  <textarea
                    rows={4}
                    value={assistMessage}
                    onChange={(e) => setAssistMessage(e.target.value)}
                    placeholder="Share flight details, room requests, or supplier questions..."
                    className="w-full px-3.5 py-2.5 rounded-xl border border-black/15 text-xs text-[#002B11] focus:outline-none focus:ring-2 focus:ring-[#00AA6C]"
                  />
                </label>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white font-display font-bold text-xs sm:text-sm cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Coordination Request</span>
                </button>
              </form>

              {assistTickets.length > 0 && (
                <div className="pt-4 border-t border-black/[0.07] space-y-2.5">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#002B11]/60">
                    Submitted Support Notes
                  </h3>
                  {assistTickets.map((t) => (
                    <div
                      key={t.id}
                      className="p-3 rounded-xl bg-[#EDF8F3] border border-[#00AA6C]/25 text-xs space-y-1"
                    >
                      <div className="flex justify-between font-bold text-[#002B11]">
                        <span>
                          {t.id} · {t.topic}
                        </span>
                        <span className="font-mono text-[#00AA6C]">{t.sentAt}</span>
                      </div>
                      <p className="text-[#002B11]/80">{t.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-black/[0.08] bg-[#F8FAF8] p-6 space-y-4 h-fit">
              <h3 className="text-base font-display font-bold text-[#002B11]">
                Direct Partner Coordination Desks
              </h3>
              <div className="space-y-3 text-xs text-[#002B11]/80">
                <div className="flex items-start gap-2.5">
                  <MapPin className="w-4 h-4 text-[#00AA6C] shrink-0 mt-0.5" />
                  <div>
                    <strong className="block text-[#002B11]">
                      Lusaka &amp; Livingstone Desks
                    </strong>
                    <span>Mosi-oa-Tunya Road, Livingstone · Rhodes Park, Lusaka</span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5">
                  <Mail className="w-4 h-4 text-[#00AA6C] shrink-0" />
                  <span>bookings@zambiaway.travel</span>
                </div>
                <div className="flex items-center gap-2.5">
                  <Phone className="w-4 h-4 text-[#00AA6C] shrink-0" />
                  <span>+260 21 332 0100 (Zambia Coordination Hours 07:00–20:00 CAT)</span>
                </div>
              </div>
              <div className="pt-3 border-t border-black/[0.07] text-[11px] text-[#002B11]/70 leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-[#00AA6C] inline mr-1.5" />
                All booking requests follow transparent 7-stage verification before payment release: Request Submitted → Awaiting Supplier Confirmation → Quotation Ready → Awaiting Customer Payment → Payment Received → Booking Confirmed.
              </div>
            </div>
          </div>
        ) : !activeRequest ? (
          <div className="rounded-2xl border border-dashed border-black/15 bg-[#F8FAF8] p-10 text-center max-w-2xl mx-auto space-y-4">
            <CalendarCheck className="w-10 h-10 text-[#00AA6C] mx-auto" />
            <h2 className="text-xl font-display font-extrabold text-[#002B11]">
              No coordinated booking requests submitted yet
            </h2>
            <p className="text-xs sm:text-sm text-[#002B11]/70">
              Build your itinerary in Trip Bill first, then submit one consolidated booking request to coordinate accommodation, transport, safaris, and restaurant reservations together.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={onOpenTripPlanner}
                className="px-5 py-2.5 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white text-xs sm:text-sm font-display font-bold cursor-pointer"
              >
                Open Trip Bill Workspace
              </button>
              <button
                type="button"
                onClick={onLoadSampleTripAndOpenCheckout}
                className="px-5 py-2.5 rounded-full bg-white border border-black/15 hover:border-[#002B11] text-xs sm:text-sm font-bold text-[#002B11] cursor-pointer"
              >
                Load Sample Trip &amp; Submit Request
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Consolidated Request Header + 5 Financial States + 7-Stage Legend */}
            <section className="rounded-2xl border border-black/[0.09] bg-white p-5 sm:p-6 space-y-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-black/[0.07]">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-sm font-extrabold text-[#002B11] tabular-nums">
                      {activeRequest.requestRef}
                    </span>
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${
                        WORKFLOW_STATUS_STYLES[activeRequest.overallStatus]
                      }`}
                    >
                      {activeRequest.overallStatus}
                    </span>
                  </div>
                  <h2 className="text-xl font-display font-extrabold text-[#002B11]">
                    {activeRequest.tripMeta.startingLocation} →{' '}
                    {activeRequest.tripMeta.destination} ({activeRequest.tripMeta.arrivalDate} to{' '}
                    {activeRequest.tripMeta.departureDate})
                  </h2>
                  <p className="text-xs text-[#002B11]/65">
                    Lead Traveler: <strong className="text-[#002B11]">{activeRequest.traveler.fullName}</strong> ·{' '}
                    {activeRequest.traveler.email} · Submitted {activeRequest.submittedAt}
                  </p>
                </div>

                <div className="no-print flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => onSendAllToSuppliers(activeRequest.requestRef)}
                    className="px-4 py-2 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-200 text-xs font-bold text-amber-900 cursor-pointer"
                  >
                    Dispatch to Suppliers
                  </button>
                  <button
                    type="button"
                    onClick={() => onRecordFullPayment(activeRequest.requestRef)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white text-xs font-extrabold cursor-pointer"
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    <span>Pay Outstanding Balance</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-black/15 text-xs font-bold text-[#002B11] cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5 text-[#00AA6C]" />
                    <span>Print</span>
                  </button>
                </div>
              </div>

              {/* 5 Financial States Metric Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                <div className="p-3.5 rounded-xl bg-[#F8FAF8] border border-black/[0.06]">
                  <div className="text-[11px] font-semibold text-[#002B11]/60">
                    1. Estimated Cost
                  </div>
                  <div className="mt-1 font-mono text-lg font-extrabold text-[#002B11] tabular-nums">
                    ${activeRequest.estimatedTotal.toFixed(2)}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8FAF8] border border-black/[0.06]">
                  <div className="text-[11px] font-semibold text-[#002B11]/60">
                    2. Supplier-Quoted Price
                  </div>
                  <div className="mt-1 font-mono text-lg font-extrabold text-[#002B11] tabular-nums">
                    {activeRequest.quotedTotal !== null
                      ? `$${activeRequest.quotedTotal.toFixed(2)}`
                      : 'Awaiting quotes'}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8FAF8] border border-black/[0.06]">
                  <div className="text-[11px] font-semibold text-[#002B11]/60">
                    3. Confirmed Booking Price
                  </div>
                  <div className="mt-1 font-mono text-lg font-extrabold text-[#00AA6C] tabular-nums">
                    {activeRequest.confirmedTotal !== null
                      ? `$${activeRequest.confirmedTotal.toFixed(2)}`
                      : 'Pending confirm'}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#F8FAF8] border border-black/[0.06]">
                  <div className="text-[11px] font-semibold text-[#002B11]/60">
                    4. Amount Paid
                  </div>
                  <div className="mt-1 font-mono text-lg font-extrabold text-[#00AA6C] tabular-nums">
                    ${activeRequest.totalPaid.toFixed(2)}
                  </div>
                </div>
                <div className="p-3.5 rounded-xl bg-[#002B11] text-white">
                  <div className="text-[11px] font-semibold text-white/75">
                    5. Outstanding Balance
                  </div>
                  <div className="mt-1 font-mono text-lg font-extrabold text-[#34E0A1] tabular-nums">
                    ${activeRequest.outstandingBalance.toFixed(2)}
                  </div>
                </div>
              </div>

              {/* 7 Booking Workflow Statuses Reference Strip */}
              <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-[#002B11]/65 pt-1">
                <span className="font-bold text-[#002B11] mr-1">
                  Workflow Stages:
                </span>
                {ALL_7_STATUSES.map((st, idx) => (
                  <span key={st} className="inline-flex items-center gap-1">
                    <span
                      className={`px-2 py-0.5 rounded-full border text-[10px] font-semibold ${
                        WORKFLOW_STATUS_STYLES[st]
                      }`}
                    >
                      {st}
                    </span>
                    {idx < ALL_7_STATUSES.length - 1 && (
                      <span aria-hidden="true">·</span>
                    )}
                  </span>
                ))}
              </div>
            </section>

            {/* Per-Supplier Coordination Items */}
            <section className="space-y-4">
              <h3 className="text-lg font-display font-bold text-[#002B11]">
                Individual Supplier Booking Requests ({filteredSupplierItems.length})
              </h3>

              {filteredSupplierItems.length === 0 ? (
                <div className="rounded-2xl border border-black/[0.08] bg-[#F8FAF8] p-8 text-center text-sm text-[#002B11]/65">
                  No supplier requests under this category for {activeRequest.requestRef}.
                </div>
              ) : (
                <div className="space-y-4">
                  {filteredSupplierItems.map((item) => {
                    const MetaIcon =
                      GROUP_META[item.pillarBookingGroup].icon;
                    const draftQuote =
                      quoteDrafts[item.id] ??
                      String(item.quotedAmount ?? item.estimatedAmount);
                    return (
                      <article
                        key={item.id}
                        className="rounded-2xl border border-black/[0.09] bg-white p-5 space-y-4"
                      >
                        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                          <div className="space-y-1.5">
                            <div className="flex flex-wrap items-center gap-2 text-xs">
                              <span className="inline-flex items-center gap-1 font-bold text-[#00AA6C]">
                                <MetaIcon className="w-3.5 h-3.5" />
                                {GROUP_META[item.pillarBookingGroup].label}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="font-mono font-semibold text-[#002B11]/70">
                                {item.supplierReference}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#002B11]/65">
                                Availability: <strong>{item.availabilityStatus}</strong>
                              </span>
                            </div>

                            <h4 className="text-lg font-display font-bold text-[#002B11]">
                              {item.title}
                            </h4>
                            <p className="text-xs text-[#002B11]/70">
                              {item.city} · {item.date} · {item.quantity}{' '}
                              {item.unitLabel}
                              {item.quantity > 1 ? 's' : ''} · {item.configurationSummary}
                            </p>
                          </div>

                          <div className="flex flex-col items-start md:items-end gap-1.5 shrink-0">
                            <span
                              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-bold ${
                                WORKFLOW_STATUS_STYLES[item.bookingStatus]
                              }`}
                            >
                              {item.bookingStatus === 'Booking Confirmed' ? (
                                <CheckCircle2 className="w-3.5 h-3.5" />
                              ) : item.bookingStatus === 'Booking Cancelled' ? (
                                <XCircle className="w-3.5 h-3.5" />
                              ) : (
                                <Clock className="w-3.5 h-3.5" />
                              )}
                              <span>{item.bookingStatus}</span>
                            </span>
                            <div className="text-xs font-mono text-[#002B11]/75 tabular-nums">
                              Est. ${item.estimatedAmount.toFixed(2)}
                              {item.quotedAmount !== null &&
                                ` · Quoted $${item.quotedAmount.toFixed(2)}`}
                              {item.amountPaid > 0 &&
                                ` · Paid $${item.amountPaid.toFixed(2)}`}
                            </div>
                          </div>
                        </div>

                        {/* Interactive Coordination Stepper Actions */}
                        <div className="no-print pt-3 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3">
                          <div className="flex flex-wrap items-center gap-2">
                            {item.bookingStatus === 'Request Submitted' && (
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateSupplierItem(
                                    activeRequest.requestRef,
                                    item.id,
                                    {
                                      bookingStatus:
                                        'Awaiting Supplier Confirmation',
                                      availabilityStatus: 'Pending Check',
                                    }
                                  )
                                }
                                className="px-3.5 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100 border border-amber-200 text-xs font-bold text-amber-900 cursor-pointer"
                              >
                                Send to Supplier
                              </button>
                            )}

                            {(item.bookingStatus === 'Request Submitted' ||
                              item.bookingStatus ===
                                'Awaiting Supplier Confirmation') && (
                              <div className="inline-flex items-center gap-1.5">
                                <input
                                  type="number"
                                  min={1}
                                  value={draftQuote}
                                  onChange={(e) =>
                                    setQuoteDrafts((prev) => ({
                                      ...prev,
                                      [item.id]: e.target.value,
                                    }))
                                  }
                                  aria-label={`Supplier quote USD for ${item.title}`}
                                  className="w-24 px-2.5 py-1 rounded-full border border-black/15 text-xs font-mono text-[#002B11]"
                                />
                                <button
                                  type="button"
                                  onClick={() => {
                                    const q = Math.max(
                                      1,
                                      Number(draftQuote) || item.estimatedAmount
                                    );
                                    onUpdateSupplierItem(
                                      activeRequest.requestRef,
                                      item.id,
                                      {
                                        quotedAmount: Number(q.toFixed(2)),
                                        bookingStatus: 'Quotation Ready',
                                        availabilityStatus: 'Available',
                                      }
                                    );
                                  }}
                                  className="px-3.5 py-1.5 rounded-full bg-sky-50 hover:bg-sky-100 border border-sky-200 text-xs font-bold text-sky-900 cursor-pointer"
                                >
                                  Record Supplier Quote
                                </button>
                              </div>
                            )}

                            {item.bookingStatus === 'Quotation Ready' && (
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateSupplierItem(
                                    activeRequest.requestRef,
                                    item.id,
                                    {
                                      bookingStatus: 'Awaiting Customer Payment',
                                    }
                                  )
                                }
                                className="px-3.5 py-1.5 rounded-full bg-orange-50 hover:bg-orange-100 border border-orange-200 text-xs font-bold text-orange-900 cursor-pointer"
                              >
                                Accept Quote → Request Payment
                              </button>
                            )}

                            {item.bookingStatus === 'Awaiting Customer Payment' && (
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateSupplierItem(
                                    activeRequest.requestRef,
                                    item.id,
                                    {
                                      amountPaid:
                                        item.quotedAmount ?? item.estimatedAmount,
                                      bookingStatus: 'Payment Received',
                                    }
                                  )
                                }
                                className="px-3.5 py-1.5 rounded-full bg-teal-50 hover:bg-teal-100 border border-teal-200 text-xs font-bold text-teal-900 cursor-pointer"
                              >
                                Record Payment
                              </button>
                            )}

                            {item.bookingStatus === 'Payment Received' && (
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateSupplierItem(
                                    activeRequest.requestRef,
                                    item.id,
                                    {
                                      confirmedAmount:
                                        item.quotedAmount ?? item.estimatedAmount,
                                      bookingStatus: 'Booking Confirmed',
                                    }
                                  )
                                }
                                className="px-3.5 py-1.5 rounded-full bg-[#34E0A1] hover:bg-[#00AA6C] text-[#002B11] hover:text-white text-xs font-extrabold cursor-pointer"
                              >
                                Issue Final Supplier Confirmation
                              </button>
                            )}
                          </div>

                          {item.bookingStatus !== 'Booking Cancelled' && (
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateSupplierItem(
                                  activeRequest.requestRef,
                                  item.id,
                                  {
                                    bookingStatus: 'Booking Cancelled',
                                    availabilityStatus: 'Unavailable',
                                  }
                                )
                              }
                              className="text-xs font-semibold text-rose-700 hover:underline cursor-pointer"
                            >
                              Cancel Request
                            </button>
                          )}
                        </div>
                      </article>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}
      </div>
    </div>
  );
};
