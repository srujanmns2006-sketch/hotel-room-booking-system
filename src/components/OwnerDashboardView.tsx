import { useMemo, useState } from 'react';
import { ROOM_TIER_DEFAULTS, ROOM_TYPE_IMAGES } from '../data/initialData';
import { Booking, BookingStatus, Room, RoomStatus, RoomType } from '../types/hotel';
import { formatCurrency, formatShortDateRange } from '../utils/storage';

interface OwnerDashboardViewProps {
  rooms: Room[];
  bookings: Booking[];
  onSaveRoom: (roomData: {
    editingId: string | null;
    number: string;
    type: RoomType;
    rate: number;
    status: RoomStatus;
  }) => string | null;
  onDeleteRoom: (roomId: string) => void;
  onUpdateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  onOpenReceipt: (booking: Booking) => void;
}

export function OwnerDashboardView({
  rooms,
  bookings,
  onSaveRoom,
  onDeleteRoom,
  onUpdateBookingStatus,
  onOpenReceipt,
}: OwnerDashboardViewProps) {
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingRoomId, setEditingRoomId] = useState<string | null>(null);
  const [roomNumber, setRoomNumber] = useState('');
  const [roomType, setRoomType] = useState<RoomType>('Single Room');
  const [roomPrice, setRoomPrice] = useState('');
  const [roomStatus, setRoomStatus] = useState<RoomStatus>('Available');
  const [editorError, setEditorError] = useState<string | null>(null);

  const [bookingSearch, setBookingSearch] = useState('');

  const metrics = useMemo(() => {
    const totalRooms = rooms.length;
    const availableToday = rooms.filter((r) => r.status === 'Available').length;
    const activeBookingsList = bookings.filter((b) => b.status !== 'Cancelled');
    const confirmedRevenue = bookings
      .filter((b) => b.status === 'Confirmed')
      .reduce((acc, b) => acc + b.totalAmount, 0);
    const activeTiers = new Set(rooms.map((r) => r.type)).size;

    return {
      totalRooms,
      availableToday,
      activeBookings: activeBookingsList.length,
      confirmedCount: bookings.filter((b) => b.status === 'Confirmed').length,
      confirmedRevenue,
      activeTiers,
    };
  }, [rooms, bookings]);

  const filteredBookings = useMemo(() => {
    const q = bookingSearch.trim().toUpperCase();
    if (!q) return bookings;
    return bookings.filter(
      (b) =>
        b.id.toUpperCase().includes(q) ||
        b.customerName.toUpperCase().includes(q) ||
        b.roomNumber.toUpperCase().includes(q)
    );
  }, [bookings, bookingSearch]);

  const openNewRoomEditor = () => {
    setEditingRoomId(null);
    setRoomNumber('');
    setRoomType('Single Room');
    setRoomPrice('');
    setRoomStatus('Available');
    setEditorError(null);
    setEditorOpen(true);
  };

  const openEditRoomEditor = (room: Room) => {
    setEditingRoomId(room.id);
    setRoomNumber(room.number);
    setRoomType(room.type);
    setRoomPrice(String(room.rate));
    setRoomStatus(room.status);
    setEditorError(null);
    setEditorOpen(true);
  };

  const closeEditor = () => {
    setEditorOpen(false);
    setEditorError(null);
  };

  const handleSave = () => {
    const cleanNum = roomNumber.trim();
    const parsedPrice = parseFloat(roomPrice);
    if (!cleanNum) {
      setEditorError('Please enter a room number.');
      return;
    }
    if (isNaN(parsedPrice) || parsedPrice <= 0) {
      setEditorError('Please enter a valid nightly rate greater than ₹0.');
      return;
    }

    const err = onSaveRoom({
      editingId: editingRoomId,
      number: cleanNum,
      type: roomType,
      rate: parsedPrice,
      status: roomStatus,
    });

    if (err) {
      setEditorError(err);
      return;
    }
    setEditorOpen(false);
  };

  return (
    <main
      id="owner-top"
      className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-page-margin py-gutter-xl flex flex-col gap-section"
    >
      {/* Owner Page Header & Primary Action */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
        <div className="flex flex-col gap-1">
          <span className="text-label-sm text-light-secondary">
            Founders &amp; Owners · Preetham P S &amp; Nilesh Naik
          </span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            Owner &amp; Admin Dashboard
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant">
            Manage room inventory, nightly rates, and view all customer reservations across Oxford
            Luxury Stay.
          </p>
        </div>

        <button
          type="button"
          onClick={openNewRoomEditor}
          className="inline-flex w-fit items-center justify-center gap-2 rounded-full bg-light-secondary text-light-on-secondary px-6 py-3 font-body transition-colors duration-state-change hover:opacity-95"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            add
          </span>
          <span className="text-label-lg">Add New Room</span>
        </button>
      </section>

      {/* Glanceable Owner Metrics */}
      <section
        aria-label="Property metrics"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg"
      >
        <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-1 shadow-sm">
          <span className="text-label-sm text-light-on-surface-variant">Total Rooms</span>
          <span className="font-headline text-headline-lg text-light-on-surface tabular-nums">
            {metrics.totalRooms}
          </span>
          <span className="text-body-md text-light-on-surface-variant">
            {metrics.activeTiers} room {metrics.activeTiers === 1 ? 'tier' : 'tiers'} active
          </span>
        </article>

        <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-1 shadow-sm">
          <span className="text-label-sm text-light-on-surface-variant">Available Today</span>
          <span className="font-headline text-headline-lg text-success tabular-nums">
            {metrics.availableToday}
          </span>
          <span className="text-body-md text-light-on-surface-variant">Ready for check-in</span>
        </article>

        <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-1 shadow-sm">
          <span className="text-label-sm text-light-on-surface-variant">Active Bookings</span>
          <span className="font-headline text-headline-lg text-light-primary tabular-nums">
            {metrics.activeBookings}
          </span>
          <span className="text-body-md text-light-on-surface-variant">
            {metrics.confirmedCount} confirmed stays
          </span>
        </article>

        <article className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg flex flex-col gap-1 shadow-sm">
          <span className="text-label-sm text-light-on-surface-variant">Monthly Revenue</span>
          <span className="font-headline text-headline-lg text-light-secondary tabular-nums">
            ₹{Math.round(metrics.confirmedRevenue).toLocaleString('en-IN')}
          </span>
          <span className="text-body-md text-light-on-surface-variant">Confirmed payments</span>
        </article>
      </section>

      {/* Inline Add / Update Room Panel */}
      {editorOpen && (
        <section
          aria-label="Room editor"
          className="rounded-md bg-light-surface-container-low border border-light-outline-variant p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex items-center justify-between gap-gutter-md">
            <h2 className="font-body text-title-lg text-light-on-surface">
              {editingRoomId ? `Update Room #${roomNumber}` : 'Add New Room'}
            </h2>
            <button
              type="button"
              onClick={closeEditor}
              className="text-label-lg text-light-on-surface-variant hover:text-light-on-surface"
            >
              Close
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <label className="flex flex-col gap-1.5">
              <span className="text-label-sm text-light-on-surface">Room Number</span>
              <input
                type="text"
                placeholder="e.g. 305"
                value={roomNumber}
                onChange={(e) => setRoomNumber(e.target.value)}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-md font-mono text-light-on-surface"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-label-sm text-light-on-surface">Room Type</span>
              <select
                value={roomType}
                onChange={(e) => setRoomType(e.target.value as RoomType)}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-md text-light-on-surface"
              >
                <option value="Single Room">Single Room</option>
                <option value="Double Room">Double Room</option>
                <option value="Deluxe Room">Deluxe Room</option>
                <option value="Suite Room">Suite Room</option>
              </select>
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-label-sm text-light-on-surface">Nightly Price (₹)</span>
              <input
                type="number"
                min="1"
                step="1"
                placeholder="12000"
                value={roomPrice}
                onChange={(e) => setRoomPrice(e.target.value)}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-md font-mono text-light-on-surface"
              />
            </label>
            <label className="flex flex-col gap-1.5">
              <span className="text-label-sm text-light-on-surface">Availability</span>
              <select
                value={roomStatus}
                onChange={(e) => setRoomStatus(e.target.value as RoomStatus)}
                className="rounded border border-light-outline-variant bg-light-surface-container-lowest px-3 py-2 text-body-md text-light-on-surface"
              >
                <option value="Available">Available</option>
                <option value="Booked">Booked</option>
              </select>
            </label>
          </div>

          {editorError && (
            <p className="text-body-md text-light-on-error-container bg-light-error-container rounded px-3.5 py-2">
              {editorError}
            </p>
          )}

          <div className="flex items-center justify-end gap-gutter-sm">
            <button
              type="button"
              onClick={closeEditor}
              className="rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-5 py-2 text-label-lg text-light-on-surface hover:bg-light-surface-container"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="rounded-full bg-light-primary text-light-on-primary px-6 py-2 text-label-lg hover:bg-light-primary-container"
            >
              Save Room
            </button>
          </div>
        </section>
      )}

      {/* Room Inventory Management Table */}
      <section aria-label="Room inventory" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Room Inventory (Rooms Table)
          </h2>
          <span className="text-body-md text-light-on-surface-variant">
            Add, update, or delete hotel rooms
          </span>
        </div>

        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-x-auto shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                <th className="px-gutter-lg py-gutter-md text-label-sm text-light-on-surface-variant">
                  Room #
                </th>
                <th className="px-gutter-lg py-gutter-md text-label-sm text-light-on-surface-variant">
                  Room Type
                </th>
                <th className="px-gutter-lg py-gutter-md text-label-sm text-light-on-surface-variant">
                  Nightly Rate
                </th>
                <th className="px-gutter-lg py-gutter-md text-label-sm text-light-on-surface-variant">
                  Availability
                </th>
                <th className="px-gutter-lg py-gutter-md text-label-sm text-light-on-surface-variant text-right">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {rooms.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-gutter-lg py-gutter-xl text-center text-body-md text-light-on-surface-variant">
                    No rooms in inventory. Click &ldquo;Add New Room&rdquo; above to add your first room.
                  </td>
                </tr>
              ) : (
                rooms.map((room) => (
                  <tr key={room.id} className="hover:bg-light-surface-container-low/50">
                    <td className="px-gutter-lg py-gutter-md font-mono text-mono-md text-light-on-surface tabular-nums whitespace-nowrap">
                      {room.number}
                    </td>
                    <td className="px-gutter-lg py-gutter-md text-body-md text-light-on-surface whitespace-nowrap">
                      {room.type}
                    </td>
                    <td className="px-gutter-lg py-gutter-md text-body-md text-light-on-surface tabular-nums whitespace-nowrap">
                      ₹{formatCurrency(room.rate)}
                    </td>
                    <td className="px-gutter-lg py-gutter-md whitespace-nowrap">
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-label-sm ${
                          room.status === 'Available'
                            ? 'bg-success-container text-on-success-container'
                            : 'bg-light-error-container text-light-on-error-container'
                        }`}
                      >
                        {room.status}
                      </span>
                    </td>
                    <td className="px-gutter-lg py-gutter-md text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-gutter-sm">
                        <button
                          type="button"
                          onClick={() => openEditRoomEditor(room)}
                          className="rounded-full border border-light-outline-variant px-3.5 py-1 text-label-sm text-light-primary hover:bg-light-surface-container"
                        >
                          Update
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteRoom(room.id)}
                          className="rounded-full border border-light-outline-variant px-3.5 py-1 text-label-sm text-light-error hover:bg-light-error-container"
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>

      {/* All Customer Bookings Table */}
      <section id="bookings-section" aria-label="Customer bookings" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            All Customer Bookings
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
              placeholder="Search by Booking ID..."
              value={bookingSearch}
              onChange={(e) => setBookingSearch(e.target.value)}
              className="w-full rounded-full border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-4 py-2 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
          </label>
        </div>

        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant overflow-x-auto shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                <th className="px-gutter-lg py-gutter-md text-label-sm text-light-on-surface-variant">
                  Booking ID
                </th>
                <th className="px-gutter-lg py-gutter-md text-label-sm text-light-on-surface-variant">
                  Customer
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
                  Manage
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant">
              {filteredBookings.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-gutter-lg py-gutter-xl text-center text-body-md text-light-on-surface-variant">
                    No customer bookings match &ldquo;{bookingSearch}&rdquo;.
                  </td>
                </tr>
              ) : (
                filteredBookings.map((booking) => (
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
                        {booking.status === 'Pending' && (
                          <button
                            type="button"
                            onClick={() => onUpdateBookingStatus(booking.id, 'Confirmed')}
                            className="rounded-full border border-light-outline-variant px-3 py-1 text-label-sm text-success hover:bg-success-container"
                          >
                            Confirm
                          </button>
                        )}
                        {booking.status !== 'Cancelled' && (
                          <button
                            type="button"
                            onClick={() => onUpdateBookingStatus(booking.id, 'Cancelled')}
                            className="rounded-full border border-light-outline-variant px-3 py-1 text-label-sm text-light-error hover:bg-light-error-container"
                          >
                            Cancel
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onOpenReceipt(booking)}
                          className="rounded-full border border-light-outline-variant px-3 py-1 text-label-sm text-light-primary hover:bg-light-surface-container"
                        >
                          Receipt
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}

export function buildRoomFromInput(input: {
  id?: string;
  number: string;
  type: RoomType;
  rate: number;
  status: RoomStatus;
}): Room {
  const defaults = ROOM_TIER_DEFAULTS[input.type];
  return {
    id: input.id ?? `room-${input.number}-${Date.now()}`,
    number: input.number,
    type: input.type,
    rate: input.rate,
    status: input.status,
    bedSpec: defaults.bedSpec,
    wing: defaults.wing,
    description: defaults.description,
    imageUrl: ROOM_TYPE_IMAGES[input.type],
    imageAlt: `${input.type} ${input.number} at Oxford Luxury Stay`,
  };
}
