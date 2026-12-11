import { INITIAL_BOOKINGS, INITIAL_CUSTOMERS, INITIAL_ROOMS } from '../data/initialData';
import { Booking, CustomerAccount, Room } from '../types/hotel';

const KEYS = {
  ROOMS: 'ols_rooms_v2',
  BOOKINGS: 'ols_bookings_v2',
  CUSTOMERS: 'ols_customers_v2',
  SESSION: 'ols_current_user_v2',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function loadRooms(): Room[] {
  return readJson<Room[]>(KEYS.ROOMS, INITIAL_ROOMS);
}

export function saveRooms(rooms: Room[]): void {
  writeJson(KEYS.ROOMS, rooms);
}

export function loadBookings(): Booking[] {
  return readJson<Booking[]>(KEYS.BOOKINGS, INITIAL_BOOKINGS);
}

export function saveBookings(bookings: Booking[]): void {
  writeJson(KEYS.BOOKINGS, bookings);
}

export function loadCustomers(): CustomerAccount[] {
  return readJson<CustomerAccount[]>(KEYS.CUSTOMERS, INITIAL_CUSTOMERS);
}

export function saveCustomers(customers: CustomerAccount[]): void {
  writeJson(KEYS.CUSTOMERS, customers);
}

export function loadSessionUser(): CustomerAccount | null {
  return readJson<CustomerAccount | null>(KEYS.SESSION, null);
}

export function saveSessionUser(user: CustomerAccount | null): void {
  writeJson(KEYS.SESSION, user);
}

export function formatShortDateRange(checkIn: string, checkOut: string): string {
  const formatOne = (iso: string) => {
    const [y, m, d] = iso.split('-').map(Number);
    if (!y || !m || !d) return iso;
    const date = new Date(y, m - 1, d);
    return date.toLocaleDateString('en-US', { month: 'short', day: '2-digit' });
  };
  return `${formatOne(checkIn)} – ${formatOne(checkOut)}`;
}

export function formatCurrency(amount: number): string {
  return amount.toLocaleString('en-IN', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatINRWhole(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}
