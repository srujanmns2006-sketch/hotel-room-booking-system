import { useMemo, useState } from 'react';
import { Booking, CustomerAccount } from '../types/hotel';
import { formatCurrency, formatShortDateRange } from '../utils/storage';

interface MyBookingsViewProps {
  bookings: Booking[];
  currentUser: CustomerAccount | null;
  onBrowseRooms: () => void;
  onOpenReceipt: (booking: Booking) => void;
  onCancelBooking: (bookingId: string) => void;
}

export function MyBookingsView({
  bookings,
  currentUser,
  onBrowseRooms,
  onOpenReceipt,
  onCancelBooking,
}: MyBookingsViewProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const guestBookings = useMemo(() => {
    const base = currentUser
      ? bookings.filter(
          (b) => b.customerEmail.toLowerCase() === currentUser.email.toLowerCase()
        )
      : bookings;

    const q = searchQuery.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (b) =>
        b.id.toLowerCase().includes(q) ||
        b.roomType.toLowerCase().includes(q) ||
        b.roomNumber.toLowerCase().includes(q) ||
        b.customerName.toLowerCase().includes(q)
    );
  }, [bookings, currentUser, searchQuery]);

  return (
    <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-page-margin py-gutter-xl flex flex-col gap-gutter-xl">
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
        <div className="flex flex-col gap-1">
          <span className="text-label-sm text-light-secondary">
            {currentUser ? `Guest Account · ${currentUser.name}` : 'All Recent Reservations'}
          </span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            My Bookings
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            {currentUser
              ? `Showing reservations for ${currentUser.email}. View receipts or manage upcoming stays.`
              : 'View recent reservations, inspect itemized receipts, or sign in to filter by your guest profile.'}
          </p>
        </div>

        <button
          type="button"
          onClick={onBrowseRooms}
          className="inline-flex w-fit items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body transition-colors duration-state-change hover:bg-light-primary-container"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add
          </span>
          <span className="text-label-lg">Book Another Room</span>
        </button>
      </section>

      <section className="flex flex-col gap-gutter-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Reservation History
          </h2>
          <label className="relative flex items-center w-full sm:w-72">
            <span
              className="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-md pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              placeholder="Search booking ID or room..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-4 py-2 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </label>
        </div>

        {guestBookings.length === 0 ? (
          <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-sm shadow-sm">
            <span
              className="material-symbols-outlined text-headline-lg text-light-on-surface-variant"
              aria-hidden="true"
            >
              event_available
            </span>
            <h3 className="font-headline text-title-lg text-light-on-surface">
              No reservations found
            </h3>
            <p className="text-body-md text-light-on-surface-variant max-w-md">
              You have no reservations matching this view yet. Browse our four suite tiers to make a
              new booking.
            </p>
            <button
              type="button"
              onClick={onBrowseRooms}
              className="mt-2 rounded-full bg-light-secondary text-light-on-secondary px-6 py-2.5 text-label-lg hover:opacity-95"
            >
              Browse Available Rooms
            </button>
          </div>
        ) : (
          <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-x-auto shadow-sm">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <th className="px-gutter-lg py-gutter-md text-label-sm text-light-on-surface-variant">
                    Booking ID
                  </th>
                  <th className="px-gutter-lg py-gutter-md text-label-sm text-light-on-surface-variant">
                    Guest
                  </th>
                  <th className="px-gutter-lg py-gutter-md text-label-sm text-light-on-surface-variant">
                    Room
                  </th>
                  <th className="px-gutter-lg py-gutter-md text-label-sm text-light-on-surface-variant">
                    Check-in / Out
                  </th>
                  <th className="px-gutter-lg py-gutter-md text-label-sm text-light-on-surface-variant">
                    Total Amount
                  </th>
                  <th className="px-gutter-lg py-gutter-md text-label-sm text-light-on-surface-variant">
                    Status
                  </th>
                  <th className="px-gutter-lg py-gutter-md text-label-sm text-light-on-surface-variant text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant">
                {guestBookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-light-surface-container-low/50">
                    <td className="px-gutter-lg py-gutter-md font-mono text-mono-md text-light-primary tabular-nums whitespace-nowrap">
                      {booking.id}
                    </td>
                    <td className="px-gutter-lg py-gutter-md text-body-md text-light-on-surface whitespace-nowrap">
                      {booking.customerName}
                    </td>
                    <td className="px-gutter-lg py-gutter-md text-body-md text-light-on-surface whitespace-nowrap">
                      {booking.roomType} #{booking.roomNumber}
                    </td>
                    <td className="px-gutter-lg py-gutter-md font-mono text-mono-md text-light-on-surface-variant tabular-nums whitespace-nowrap">
                      {formatShortDateRange(booking.checkIn, booking.checkOut)}
                    </td>
                    <td className="px-gutter-lg py-gutter-md text-body-md text-light-on-surface tabular-nums whitespace-nowrap">
                      ₹{formatCurrency(booking.totalAmount)}
                    </td>
                    <td className="px-gutter-lg py-gutter-md whitespace-nowrap">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-label-sm ${
                          booking.status === 'Confirmed'
                            ? 'bg-success-container text-on-success-container'
                            : booking.status === 'Pending'
                            ? 'bg-warning-container text-on-warning-container'
                            : 'bg-light-error-container text-light-on-error-container'
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-gutter-lg py-gutter-md text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-gutter-sm">
                        <button
                          type="button"
                          onClick={() => onOpenReceipt(booking)}
                          className="rounded-full border border-light-outline-variant px-3.5 py-1 text-label-sm text-light-primary hover:bg-light-surface-container"
                        >
                          Receipt
                        </button>
                        {booking.status !== 'Cancelled' && (
                          <button
                            type="button"
                            onClick={() => onCancelBooking(booking.id)}
                            className="rounded-full border border-light-outline-variant px-3.5 py-1 text-label-sm text-light-error hover:bg-light-error-container"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
