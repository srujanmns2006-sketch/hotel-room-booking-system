export type RoomType = 'Single Room' | 'Double Room' | 'Deluxe Room' | 'Suite Room';

export type RoomStatus = 'Available' | 'Booked';

export type BookingStatus = 'Confirmed' | 'Pending' | 'Cancelled';

export type AppView = 'home' | 'my-bookings' | 'hotel-info' | 'auth' | 'admin';

export type AuthMode = 'signin' | 'register';

export interface Room {
  id: string;
  number: string;
  type: RoomType;
  rate: number;
  status: RoomStatus;
  bedSpec: string;
  wing: string;
  description: string;
  imageUrl: string;
  imageAlt: string;
}

export interface Booking {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  roomType: RoomType;
  roomNumber: string;
  nightlyRate: number;
  checkIn: string;
  checkOut: string;
  nights: number;
  subtotal: number;
  tax: number;
  totalAmount: number;
  status: BookingStatus;
  createdAt: string;
}

export interface CustomerAccount {
  id: string;
  name: string;
  email: string;
  phone: string;
  password: string;
  role: 'guest' | 'owner';
}
