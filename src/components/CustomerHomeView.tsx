import { FormEvent, useEffect, useMemo, useState } from 'react';
import { HERO_COURTYARD_IMAGE } from '../data/initialData';
import { Booking, CustomerAccount, Room, RoomType } from '../types/hotel';
import { formatCurrency } from '../utils/storage';
import { ResilientImage } from './ResilientImage';

interface CustomerHomeViewProps {
  rooms: Room[];
  currentUser: CustomerAccount | null;
  onCreateBooking: (booking: Omit<Booking, 'id' | 'createdAt' | 'status'>) => Booking;
  onOpenReceipt: (booking: Booking) => void;
  onGoToMyBookings: () => void;
}

const FILTER_OPTIONS: Array<{ label: string; value: 'All' | RoomType }> = [
  { label: 'All Rooms', value: 'All' },
  { label: 'Single', value: 'Single Room' },
  { label: 'Double', value: 'Double Room' },
  { label: 'Deluxe', value: 'Deluxe Room' },
  { label: 'Suite', value: 'Suite Room' },
];

export function CustomerHomeView({
  rooms,
  currentUser,
  onCreateBooking,
  onOpenReceipt,
  onGoToMyBookings,
}: CustomerHomeViewProps) {
  const [selectedFilter, setSelectedFilter] = useState<'All' | RoomType>('All');

  // Default to Deluxe Room #304 if available, otherwise first available room
  const defaultRoom = useMemo(() => {
    return (
      rooms.find((r) => r.number === '304' && r.status === 'Available') ||
      rooms.find((r) => r.status === 'Available') ||
      rooms[0]
    );
  }, [rooms]);

  const [selectedRoomId, setSelectedRoomId] = useState<string>(defaultRoom?.id ?? '');

  const selectedRoom = useMemo(() => {
    return rooms.find((r) => r.id === selectedRoomId) || defaultRoom;
  }, [rooms, selectedRoomId, defaultRoom]);

  const [checkIn, setCheckIn] = useState('2026-12-18');
  const [checkOut, setCheckOut] = useState('2026-12-21');
  const [guestName, setGuestName] = useState(currentUser?.name || 'Elena Vance');
  const [guestEmail, setGuestEmail] = useState(currentUser?.email || 'elena.vance@domain.com');
  const [guestPhone, setGuestPhone] = useState(currentUser?.phone || '+91 98450 21409');
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  useEffect(() => {
    if (currentUser) {
      setGuestName(currentUser.name);
      setGuestEmail(currentUser.email);
      if (currentUser.phone) {
        setGuestPhone(currentUser.phone);
      }
    }
  }, [currentUser]);

  const filteredRooms = useMemo(() => {
    if (selectedFilter === 'All') return rooms;
    return rooms.filter((r) => r.type === selectedFilter);
  }, [rooms, selectedFilter]);

  const { nights, dateValid, subtotal, tax, total } = useMemo(() => {
    const start = new Date(checkIn);
    const end = new Date(checkOut);
    const valid = !isNaN(start.getTime()) && !isNaN(end.getTime()) && end > start;
    const diffDays = valid
      ? Math.round((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24))
      : 1;
    const nightCount = diffDays > 0 ? diffDays : 1;
    const rate = selectedRoom?.rate ?? 0;
    const sub = rate * nightCount;
    const taxAmt = sub * 0.1;
    return {
      nights: nightCount,
      dateValid: valid,
      subtotal: sub,
      tax: taxAmt,
      total: sub + taxAmt,
    };
  }, [checkIn, checkOut, selectedRoom]);

  const handleSelectRoom = (room: Room) => {
    if (room.status === 'Booked') return;
    setSelectedRoomId(room.id);
    setConfirmedBooking(null);
    setFormError(null);
  };

  const handleConfirmBooking = (e?: FormEvent) => {
    if (e) e.preventDefault();
    setFormError(null);

    if (!selectedRoom) {
      setFormError('Please select an available room first.');
      return;
    }
    if (selectedRoom.status === 'Booked') {
      setFormError('This room is currently booked. Please select an available room.');
      return;
    }
    if (!dateValid) {
      setFormError('Check-out date must be at least one night after the check-in date.');
      return;
    }
    if (!guestName.trim() || !guestEmail.trim() || !guestPhone.trim()) {
      setFormError('Please enter guest full name, email address, and phone number.');
      return;
    }

    const created = onCreateBooking({
      customerName: guestName.trim(),
      customerEmail: guestEmail.trim(),
      customerPhone: guestPhone.trim(),
      roomType: selectedRoom.type,
      roomNumber: selectedRoom.number,
      nightlyRate: selectedRoom.rate,
      checkIn,
      checkOut,
      nights,
      subtotal,
      tax,
      totalAmount: total,
    });

    setConfirmedBooking(created);
  };

  const handleCancelForm = () => {
    setConfirmedBooking(null);
    setFormError(null);
    setGuestName('');
    setGuestEmail('');
    setGuestPhone('');
  };

  return (
    <main
      id="top"
      className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-page-margin py-gutter-xl flex flex-col gap-section"
    >
      {/* Hero Showcase */}
      <section
        aria-label="Hotel Overview"
        className="relative rounded-md overflow-hidden border border-light-outline-variant"
      >
        <ResilientImage
          src={HERO_COURTYARD_IMAGE}
          alt="Sun-lit limestone courtyard at Oxford Luxury Stay"
          className="w-full h-[360px] object-cover"
          fallbackTitle="Oxford Luxury Stay Courtyard"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-light-primary/90 via-light-primary/70 to-light-primary/25 flex items-center">
          <div className="p-gutter-lg sm:p-gutter-xl max-w-xl flex flex-col gap-gutter-md">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container px-3 py-1 text-label-sm">
              4 Room Tiers · Instant Availability
            </span>
            <h1 className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-primary text-balance">
              Quiet courtyard stays, tailored to your schedule.
            </h1>
            <p className="font-body text-body-lg text-light-on-primary/90 text-pretty max-w-prose">
              Select from our Single, Double, Deluxe, and Suite rooms. Pick your dates below to
              calculate your stay and reserve immediately.
            </p>
            <div className="pt-1 flex items-center gap-gutter-md">
              <a
                href="#rooms"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-6 py-3 font-body transition-colors duration-state-change ease-state-change hover:opacity-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-secondary"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  calendar_month
                </span>
                <span className="text-label-lg">Browse Available Rooms</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Room Catalog (2x2 Grid) */}
      <section id="rooms" className="flex flex-col gap-gutter-lg">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-1">
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
              Available Hotel Rooms
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Compare room numbers, nightly rates, and live availability across all four room types.
            </p>
          </div>

          {/* Room Type Filter Pills */}
          <div role="group" aria-label="Filter by room type" className="flex flex-wrap items-center gap-gutter-sm">
            {FILTER_OPTIONS.map((opt) => {
              const active = selectedFilter === opt.value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => setSelectedFilter(opt.value)}
                  className={`rounded-full px-4 py-2 text-label-lg transition-colors duration-state-change ${
                    active
                      ? 'bg-light-primary text-light-on-primary'
                      : 'border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 2x2 Room Cards Grid */}
        {filteredRooms.length === 0 ? (
          <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm">
            <p className="text-title-md text-light-on-surface">No rooms match this tier</p>
            <p className="text-body-md text-light-on-surface-variant">
              Try selecting another room tier or reset the filter to see all suites.
            </p>
            <button
              type="button"
              onClick={() => setSelectedFilter('All')}
              className="mt-2 rounded-full bg-light-primary text-light-on-primary px-5 py-2 text-label-lg"
            >
              Show All Rooms
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg items-stretch">
            {filteredRooms.map((room) => {
              const isSelected = selectedRoom?.id === room.id;
              const isAvailable = room.status === 'Available';
              return (
                <article
                  key={room.id}
                  className={`h-full rounded-md bg-light-surface-container-lowest overflow-hidden shadow-sm flex flex-col justify-between transition-colors duration-state-change ${
                    isSelected
                      ? 'border-2 border-light-primary'
                      : 'border border-light-outline-variant'
                  }`}
                >
                  <div>
                    <ResilientImage
                      src={room.imageUrl}
                      alt={room.imageAlt}
                      className="w-full h-56 object-cover"
                      fallbackTitle={`${room.type} #${room.number}`}
                    />
                    <div className="p-gutter-lg flex flex-col gap-gutter-md">
                      <header className="flex items-start justify-between gap-gutter-md">
                        <div className="flex flex-col gap-1">
                          <h3 className="font-body text-title-lg text-light-on-surface">
                            {room.type}
                          </h3>
                          <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                            Room {room.number} · {room.bedSpec} · {room.wing}
                          </p>
                        </div>
                        <span
                          role="status"
                          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 shrink-0 text-label-sm ${
                            isAvailable
                              ? 'bg-success-container text-on-success-container'
                              : 'bg-light-error-container text-light-on-error-container'
                          }`}
                        >
                          {room.status}
                        </span>
                      </header>
                      <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                        {room.description}
                      </p>
                    </div>
                  </div>

                  <footer className="px-gutter-lg py-gutter-md bg-light-surface-container-low border-t border-light-outline-variant flex items-center justify-between gap-gutter-md">
                    <div className="flex items-baseline gap-1">
                      <span className="font-body text-title-lg text-light-primary tabular-nums">
                        ₹{formatCurrency(room.rate)}
                      </span>
                      <span className="font-body text-label-sm text-light-on-surface-variant">
                        / night
                      </span>
                    </div>
                    <button
                      type="button"
                      disabled={!isAvailable}
                      onClick={() => handleSelectRoom(room)}
                      className={`rounded-full px-5 py-2.5 text-label-lg font-body transition-colors duration-state-change ${
                        !isAvailable
                          ? 'bg-light-surface-variant text-light-on-surface-variant cursor-not-allowed'
                          : isSelected
                          ? 'bg-light-secondary text-light-on-secondary'
                          : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                      }`}
                    >
                      {!isAvailable ? 'Booked' : isSelected ? 'Selected' : 'Select Room'}
                    </button>
                  </footer>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Dedicated Booking & Automatic Total Calculation Section */}
      <section
        id="booking-panel"
        className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg sm:p-gutter-xl shadow-sm"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          {/* Left Column: Dates & Customer Details Form */}
          <div className="lg:col-span-7 flex flex-col gap-gutter-lg">
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                Complete Your Reservation
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Enter your stay dates and guest contact details. Totals update automatically.
              </p>
            </div>

            <form id="booking-form" onSubmit={handleConfirmBooking} className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
              <label className="flex flex-col gap-1.5">
                <span className="text-label-lg text-light-on-surface">Check-in Date</span>
                <input
                  id="checkin-date"
                  type="date"
                  value={checkIn}
                  onChange={(e) => {
                    setCheckIn(e.target.value);
                    setConfirmedBooking(null);
                  }}
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface font-mono focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-lg text-light-on-surface">Check-out Date</span>
                <input
                  id="checkout-date"
                  type="date"
                  value={checkOut}
                  onChange={(e) => {
                    setCheckOut(e.target.value);
                    setConfirmedBooking(null);
                  }}
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface font-mono focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="sm:col-span-2 flex flex-col gap-1.5">
                <span className="text-label-lg text-light-on-surface">Customer Full Name</span>
                <input
                  id="guest-name"
                  type="text"
                  placeholder="Elena Vance"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-lg text-light-on-surface">Email Address</span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-md pointer-events-none"
                    aria-hidden="true"
                  >
                    mail
                  </span>
                  <input
                    id="guest-email"
                    type="email"
                    placeholder="elena.vance@domain.com"
                    value={guestEmail}
                    onChange={(e) => setGuestEmail(e.target.value)}
                    inputMode="email"
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-3.5 py-2.5 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-label-lg text-light-on-surface">Phone Number</span>
                <div className="relative flex items-center">
                  <span
                    className="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-md pointer-events-none"
                    aria-hidden="true"
                  >
                    call
                  </span>
                  <input
                    id="guest-phone"
                    type="tel"
                    placeholder="+91 98450 21409"
                    value={guestPhone}
                    onChange={(e) => setGuestPhone(e.target.value)}
                    inputMode="tel"
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-3.5 py-2.5 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </div>
              </label>
            </form>

            {formError && (
              <div
                role="alert"
                className="rounded bg-light-error-container text-light-on-error-container px-4 py-3 flex items-center gap-2 text-body-md"
              >
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  error
                </span>
                <span>{formError}</span>
              </div>
            )}
          </div>

          {/* Right Column: Live Calculation Summary */}
          <div className="lg:col-span-5 rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-md">
                <div>
                  <span className="text-label-sm text-light-on-surface-variant">Selected Room</span>
                  <h3 className="font-body text-title-lg text-light-on-surface">
                    {selectedRoom ? `${selectedRoom.type} · #${selectedRoom.number}` : 'No room selected'}
                  </h3>
                </div>
                <span className="rounded-full bg-light-surface-container px-3 py-1 text-label-sm text-light-on-surface tabular-nums shrink-0">
                  ₹{formatCurrency(selectedRoom?.rate ?? 0)} / night
                </span>
              </div>

              <div className="flex flex-col gap-gutter-sm text-body-md">
                <div className="flex items-center justify-between">
                  <span className="text-light-on-surface-variant">Stay Duration</span>
                  <span className="text-light-on-surface tabular-nums">
                    {nights} {nights === 1 ? 'night' : 'nights'}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-light-on-surface-variant">Room Subtotal</span>
                  <span className="text-light-on-surface tabular-nums">
                    ₹{formatCurrency(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-light-on-surface-variant">Hospitality Tax (10%)</span>
                  <span className="text-light-on-surface tabular-nums">₹{formatCurrency(tax)}</span>
                </div>
              </div>

              <div className="pt-gutter-md border-t border-light-outline-variant flex items-baseline justify-between">
                <span className="font-body text-title-md text-light-on-surface">
                  Total Booking Amount
                </span>
                <span className="font-headline text-headline-md text-light-primary tabular-nums">
                  ₹{formatCurrency(total)}
                </span>
              </div>
            </div>

            {/* Inline Confirmation Banner */}
            {confirmedBooking && (
              <div className="rounded bg-success-container text-on-success-container p-gutter-md flex flex-col gap-2">
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    check_circle
                  </span>
                  <span className="text-label-lg">
                    Booking Confirmed ·{' '}
                    <span className="font-mono">{confirmedBooking.id}</span>
                  </span>
                </div>
                <p className="text-body-md">
                  Your room is held. Proceed to Payment to generate your booking receipt.
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenReceipt(confirmedBooking)}
                    className="rounded-full bg-success text-on-success px-4 py-1.5 text-label-sm hover:opacity-95"
                  >
                    Proceed to Payment &amp; Receipt
                  </button>
                  <button
                    type="button"
                    onClick={onGoToMyBookings}
                    className="rounded-full border border-on-success-container/30 px-4 py-1.5 text-label-sm text-on-success-container hover:bg-on-success-container/10"
                  >
                    View My Bookings
                  </button>
                </div>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => handleConfirmBooking()}
                className="w-full sm:flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body transition-colors duration-state-change hover:bg-light-primary-container"
              >
                <span className="text-label-lg">Confirm Booking</span>
              </button>
              <button
                type="button"
                onClick={handleCancelForm}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface px-5 py-3 font-body transition-colors duration-state-change hover:bg-light-surface-container"
              >
                <span className="text-label-lg">Cancel</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
