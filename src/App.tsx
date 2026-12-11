import { useEffect, useState } from 'react';
import { AuthView } from './components/AuthView';
import { CustomerHomeView } from './components/CustomerHomeView';
import { Footer } from './components/Footer';
import { HotelDetailsView } from './components/HotelDetailsView';
import { MyBookingsView } from './components/MyBookingsView';
import { Navbar } from './components/Navbar';
import { buildRoomFromInput, OwnerDashboardView } from './components/OwnerDashboardView';
import { ReceiptModal } from './components/ReceiptModal';
import {
  AppView,
  AuthMode,
  Booking,
  BookingStatus,
  CustomerAccount,
  Room,
  RoomStatus,
  RoomType,
} from './types/hotel';
import {
  loadBookings,
  loadCustomers,
  loadRooms,
  loadSessionUser,
  saveBookings,
  saveCustomers,
  saveRooms,
  saveSessionUser,
} from './utils/storage';

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [authMode, setAuthMode] = useState<AuthMode>('signin');

  const [rooms, setRooms] = useState<Room[]>(() => loadRooms());
  const [bookings, setBookings] = useState<Booking[]>(() => loadBookings());
  const [customers, setCustomers] = useState<CustomerAccount[]>(() => loadCustomers());
  const [currentUser, setCurrentUser] = useState<CustomerAccount | null>(() => loadSessionUser());
  const [activeReceipt, setActiveReceipt] = useState<Booking | null>(null);

  useEffect(() => {
    saveRooms(rooms);
  }, [rooms]);

  useEffect(() => {
    saveBookings(bookings);
  }, [bookings]);

  useEffect(() => {
    saveCustomers(customers);
  }, [customers]);

  useEffect(() => {
    saveSessionUser(currentUser);
  }, [currentUser]);

  const handleNavigate = (view: AppView, nextAuthMode?: AuthMode) => {
    if (nextAuthMode) {
      setAuthMode(nextAuthMode);
    }
    setCurrentView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    if (currentView === 'my-bookings') {
      setCurrentView('home');
    }
  };

  const handleCreateBooking = (
    draft: Omit<Booking, 'id' | 'createdAt' | 'status'>
  ): Booking => {
    const newId = `OLS-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: Booking = {
      ...draft,
      id: newId,
      status: 'Confirmed',
      createdAt: new Date().toISOString(),
    };
    setBookings((prev) => [newBooking, ...prev]);
    return newBooking;
  };

  const handleUpdateBookingStatus = (bookingId: string, status: BookingStatus) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
    );
    setActiveReceipt((prev) =>
      prev && prev.id === bookingId ? { ...prev, status } : prev
    );
  };

  const handleSaveRoom = (input: {
    editingId: string | null;
    number: string;
    type: RoomType;
    rate: number;
    status: RoomStatus;
  }): string | null => {
    const duplicate = rooms.find(
      (r) => r.number.toLowerCase() === input.number.toLowerCase() && r.id !== input.editingId
    );
    if (duplicate) {
      return `Room #${input.number} already exists in the inventory.`;
    }

    if (input.editingId) {
      setRooms((prev) =>
        prev.map((r) =>
          r.id === input.editingId
            ? buildRoomFromInput({
                id: r.id,
                number: input.number,
                type: input.type,
                rate: input.rate,
                status: input.status,
              })
            : r
        )
      );
    } else {
      const created = buildRoomFromInput({
        number: input.number,
        type: input.type,
        rate: input.rate,
        status: input.status,
      });
      setRooms((prev) => [...prev, created]);
    }
    return null;
  };

  const handleDeleteRoom = (roomId: string) => {
    setRooms((prev) => prev.filter((r) => r.id !== roomId));
  };

  const handleSignInSuccess = (account: CustomerAccount) => {
    setCurrentUser(account);
    if (account.role === 'owner') {
      setCurrentView('admin');
    } else {
      setCurrentView('home');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRegisterSuccess = (
    draft: Omit<CustomerAccount, 'id' | 'role'>
  ): CustomerAccount => {
    const created: CustomerAccount = {
      ...draft,
      id: `cust-${Date.now()}`,
      role: 'guest',
    };
    setCustomers((prev) => [...prev, created]);
    setCurrentUser(created);
    return created;
  };

  if (currentView === 'auth') {
    return (
      <AuthView
        initialMode={authMode}
        customers={customers}
        onSignInSuccess={handleSignInSuccess}
        onRegisterSuccess={handleRegisterSuccess}
        onBackToRooms={() => handleNavigate('home')}
        onOpenOwnerPortal={() => handleNavigate('admin')}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body">
      <Navbar
        currentView={currentView}
        currentUser={currentUser}
        onNavigate={handleNavigate}
        onSignOut={handleSignOut}
      />

      {currentView === 'home' && (
        <CustomerHomeView
          rooms={rooms}
          currentUser={currentUser}
          onCreateBooking={handleCreateBooking}
          onOpenReceipt={(booking) => setActiveReceipt(booking)}
          onGoToMyBookings={() => handleNavigate('my-bookings')}
        />
      )}

      {currentView === 'my-bookings' && (
        <MyBookingsView
          bookings={bookings}
          currentUser={currentUser}
          onBrowseRooms={() => handleNavigate('home')}
          onOpenReceipt={(booking) => setActiveReceipt(booking)}
          onCancelBooking={(bookingId) => handleUpdateBookingStatus(bookingId, 'Cancelled')}
        />
      )}

      {currentView === 'hotel-info' && (
        <HotelDetailsView onBookRoom={() => handleNavigate('home')} />
      )}

      {currentView === 'admin' && (
        <OwnerDashboardView
          rooms={rooms}
          bookings={bookings}
          onSaveRoom={handleSaveRoom}
          onDeleteRoom={handleDeleteRoom}
          onUpdateBookingStatus={handleUpdateBookingStatus}
          onOpenReceipt={(booking) => setActiveReceipt(booking)}
        />
      )}

      <Footer onNavigate={(view) => handleNavigate(view)} />

      <ReceiptModal
        booking={activeReceipt}
        onClose={() => setActiveReceipt(null)}
        onConfirmPayment={(bookingId) => handleUpdateBookingStatus(bookingId, 'Confirmed')}
      />
    </div>
  );
}
