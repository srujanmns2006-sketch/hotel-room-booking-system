import { Booking, CustomerAccount, Room, RoomType } from '../types/hotel';

export const HERO_COURTYARD_IMAGE =
  'https://lh3.googleusercontent.com/aida/ALJJyrAUChvxtoBW2aR2ekMfKYW6skfA3QC8fiYviUC69vcW7ROAAuctFWbMSStcVx89O12StwT46TL8Ia7mTWj1xMj7l3FZ3Fj_xoZRFk39ZeeHYpDr5PdlvIkstodG6fNzfwd5RX9wkoeKD2Ya7JnHPIed9Zj5W3F2mOQrAb4nUIYqoFl_GPc1dJDxEgw8W9mh2rj1Q4TAlarOEGNkXvFuTHG7yPUjKNcWOKyq4b0yQF4PN-UoIWl143nmLA';

export const HOTEL_EXTERIOR_IMAGE =
  '/src/assets/images/oxford_hotel_exterior_1796980291638.jpg';

export const HOTEL_OWNER_IMAGE =
  '/assets/aistudio/WhatsApp_Image_2026-12-11_at_2.52.42_PM_ea16c654.jpeg';

export const ROOM_TYPE_IMAGES: Record<RoomType, string> = {
  'Single Room':
    'https://lh3.googleusercontent.com/aida/ALJJyrD-L9Lek8cwR0knp0WPX72RsV7Q5EinM7JfZdceyyyXF0xvbiHNe4k5kAWgQYz7-eTJvsKXSU-YZ8elZH3k9YrNcN9pRaBJZhmwVy0SSZsYPwhsRO67E7W0B8cLY7OhcJBUGZTUKeL8RpE74cs9O4HPen5qLg7QpstkEhoNN6MIJIOH1esFSZ3QAipJBmjhuhw1ooUKKBOZqPfVzL2yBA3HsLsyaXQHe0jg2kazquWIQLxMkjCO',
  'Double Room':
    'https://lh3.googleusercontent.com/aida/ALJJyrAxUaHySp-ohaTW7b0IY40Y3lWSGZGYicQyESVF0HYGcW55Ed_ER4TQ-J73ThxNxxSr2iUmd40VNEXH_uy45T3wdr94fR37jFkbFsMu5_O9xO0a3ebaRV1MJSHbsE-VcqkWrJvD9nHwyGsrnh4gbP0F4EjT2K9Q5nOKdOrAFcUTeWa8YSOJz4V8xPeK3XioVGfbid22-VoeKLa2zo-eOuzmoZKU2B3Gm7YQGcEk2cUiG-GFdXs',
  'Deluxe Room':
    'https://lh3.googleusercontent.com/aida/ALJJyrCCvILfWtypuApP2B6ppbDTljVTjeSt0ic_MzjyOuiN9hmMXYo9ejmr6E8XW77PgrhEFyqE75BsTbZOQc4SaOuPodEPO9y8QefsHiAgwmHcQlOkJzZea23ci9NEEQKMt8R-ZeJPA63cMZ5X4SE0iheRrXxHJobqK7m4ltzGMEXqkW0mp7bJdJ3lyWblyPvwylC5NKI4Q4V7KZ3WMZUZife5OLJQ9cWCGFqW-9eLNDeXxeRmwwg9',
  'Suite Room':
    'https://lh3.googleusercontent.com/aida/ALJJyrB8bvnMAfcrof8MqFmKpl6Iz7Bnv0E5bx4Rkp6n448bgZGWwhDTje-VwBDhaCpnY8c6PWuXPq2K_PETySfLqN8XDvhUlfOvwb0XuIGaxGBJLjpb4zl7jIoSQUvkJLGDKcHw-ZS8uQgBrqgY5PZtVVDXBKKG-VMozQtizLMcPPqUyH5YCX2Ll9QTf1Dz8oOWIXC3U7ZFqFGaA0P3TnkyGu3jEEurZ2ae3S9siH4DU6wkiGqXJOs',
};

export const ROOM_TIER_DEFAULTS: Record<
  RoomType,
  { bedSpec: string; wing: string; description: string }
> = {
  'Single Room': {
    bedSpec: '1 Queen Bed',
    wing: 'Garden Wing',
    description:
      'Quiet garden-facing room with a solid oak writing desk, espresso bar, and walk-in rain shower.',
  },
  'Double Room': {
    bedSpec: '2 Double Beds',
    wing: 'Courtyard',
    description:
      'Bright second-floor room with two tailored double beds, acoustic shutters, and seating alcove.',
  },
  'Deluxe Room': {
    bedSpec: '1 King Bed',
    wing: 'Balcony',
    description:
      'Sun-lit corner room with tall French doors opening onto a private limestone balcony and soaking tub.',
  },
  'Suite Room': {
    bedSpec: 'King + Lounge',
    wing: 'Terrace',
    description:
      'Top-floor suite with a separate living salon, dining table for four, and panoramic rooftop terrace.',
  },
};

export const INITIAL_ROOMS: Room[] = [
  {
    id: 'room-104',
    number: '104',
    type: 'Single Room',
    rate: 6500,
    status: 'Available',
    bedSpec: '1 Queen Bed',
    wing: 'Garden Wing',
    description:
      'Quiet garden-facing room with a solid oak writing desk, espresso bar, and walk-in rain shower.',
    imageUrl: ROOM_TYPE_IMAGES['Single Room'],
    imageAlt: 'Single Room 104 with queen bed and oak desk',
  },
  {
    id: 'room-208',
    number: '208',
    type: 'Double Room',
    rate: 9500,
    status: 'Available',
    bedSpec: '2 Double Beds',
    wing: 'Courtyard',
    description:
      'Bright second-floor room with two tailored double beds, acoustic shutters, and seating alcove.',
    imageUrl: ROOM_TYPE_IMAGES['Double Room'],
    imageAlt: 'Double Room 208 with two double beds',
  },
  {
    id: 'room-304',
    number: '304',
    type: 'Deluxe Room',
    rate: 14500,
    status: 'Available',
    bedSpec: '1 King Bed',
    wing: 'Balcony',
    description:
      'Sun-lit corner room with tall French doors opening onto a private limestone balcony and soaking tub.',
    imageUrl: ROOM_TYPE_IMAGES['Deluxe Room'],
    imageAlt: 'Deluxe Room 304 with king bed and French balcony doors',
  },
  {
    id: 'room-402',
    number: '402',
    type: 'Suite Room',
    rate: 22000,
    status: 'Available',
    bedSpec: 'King + Lounge',
    wing: 'Terrace',
    description:
      'Top-floor suite with a separate living salon, dining table for four, and panoramic rooftop terrace.',
    imageUrl: ROOM_TYPE_IMAGES['Suite Room'],
    imageAlt: 'Suite Room 402 with separate living lounge and terrace',
  },
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'OLS-2026-4819',
    customerName: 'Elena Vance',
    customerEmail: 'elena.vance@domain.com',
    customerPhone: '+91 98450 21409',
    roomType: 'Deluxe Room',
    roomNumber: '304',
    nightlyRate: 14500,
    checkIn: '2026-12-18',
    checkOut: '2026-12-21',
    nights: 3,
    subtotal: 43500,
    tax: 4350,
    totalAmount: 47850,
    status: 'Confirmed',
    createdAt: '2026-12-10T10:15:00Z',
  },
  {
    id: 'OLS-2026-4792',
    customerName: 'Julian Mercer',
    customerEmail: 'julian@domain.com',
    customerPhone: '+91 98201 44510',
    roomType: 'Suite Room',
    roomNumber: '402',
    nightlyRate: 22000,
    checkIn: '2026-12-14',
    checkOut: '2026-12-17',
    nights: 3,
    subtotal: 66000,
    tax: 6600,
    totalAmount: 72600,
    status: 'Confirmed',
    createdAt: '2026-12-09T14:30:00Z',
  },
  {
    id: 'OLS-2026-4755',
    customerName: 'Clara Lindqvist',
    customerEmail: 'clara.lindqvist@domain.com',
    customerPhone: '+91 98802 77321',
    roomType: 'Double Room',
    roomNumber: '208',
    nightlyRate: 9500,
    checkIn: '2026-12-12',
    checkOut: '2026-12-14',
    nights: 2,
    subtotal: 19000,
    tax: 1900,
    totalAmount: 20900,
    status: 'Pending',
    createdAt: '2026-12-08T09:00:00Z',
  },
  {
    id: 'OLS-2026-4710',
    customerName: 'Devon Patel',
    customerEmail: 'devon.patel@domain.com',
    customerPhone: '+91 99001 55280',
    roomType: 'Single Room',
    roomNumber: '104',
    nightlyRate: 6500,
    checkIn: '2026-12-09',
    checkOut: '2026-12-10',
    nights: 1,
    subtotal: 6500,
    tax: 650,
    totalAmount: 7150,
    status: 'Cancelled',
    createdAt: '2026-12-07T18:45:00Z',
  },
];

export const INITIAL_CUSTOMERS: CustomerAccount[] = [
  {
    id: 'cust-elena',
    name: 'Elena Vance',
    email: 'elena.vance@domain.com',
    phone: '+91 98450 21409',
    password: 'password123',
    role: 'guest',
  },
  {
    id: 'cust-julian',
    name: 'Julian Mercer',
    email: 'julian@domain.com',
    phone: '+91 98201 44510',
    password: 'password123',
    role: 'guest',
  },
  {
    id: 'owner-founders',
    name: 'Preetham P S & Nilesh Naik',
    email: 'founders@oxfordluxurystay.in',
    phone: '+91 80 4120 8800',
    password: 'owner2026',
    role: 'owner',
  },
];

export const HOTEL_PROFILE = {
  name: 'Oxford Luxury Stay',
  tagline: 'Heritage Courtyard Sanctuary · Bengaluru',
  established: '2014',
  addressLine1: 'Bommanahalli, Beside Hongasandra Metro Station',
  addressLine2: 'Hosur Main Road, Bengaluru, Karnataka 560068, India',
  coordinates: '12.8994° N, 77.6256° E',
  checkInTime: '2:00 PM IST',
  checkOutTime: '11:00 AM IST',
  frontDeskPhone: '+91 80 4120 8800',
  reservationsEmail: 'reservations@oxfordluxurystay.in',
  owner: {
    name: 'Preetham P S & Nilesh Naik',
    title: 'Founders & Managing Proprietors',
    experience: 'Co-Founders · Heritage Hospitality & Courtyard Stays',
    bio: 'Co-founders Preetham P S and Nilesh Naik established Oxford Luxury Stay to bring together timeless courtyard architecture, attentive South Indian hospitality, and peaceful luxury accommodations for travelers in Bengaluru.',
    email: 'founders@oxfordluxurystay.in',
    phone: '+91 80 4120 8801',
    officeHours: 'Mon – Sat · 10:00 AM – 6:30 PM IST',
  },
  landmarks: [
    { label: 'Hongasandra Metro Station (Yellow Line)', distance: '100 m · 1 min walk' },
    { label: 'Central Silk Board Junction', distance: '2.8 km · 7 min drive' },
    { label: 'Electronic City Phase 1', distance: '6.5 km · 14 min via Hosur Rd' },
    { label: 'Kempegowda International Airport (BLR)', distance: '43 km · 55 min via ORR' },
  ],
  managementContacts: [
    {
      role: 'General Manager',
      name: 'Mallikarjun E U',
      department: 'Executive Operations & Guest Quality',
      phone: '+91 80 4120 8802',
      email: 'mallikarjun.eu@oxfordluxurystay.in',
      availability: '9:00 AM – 7:00 PM IST',
    },
    {
      role: 'Front Desk & Reservations Manager',
      name: 'Srujan',
      department: '24/7 Room Bookings & Airport Transfers',
      phone: '+91 80 4120 8800',
      email: 'srujan@oxfordluxurystay.in',
      availability: '24 Hours · Daily',
    },
    {
      role: 'Chief Concierge & Guest Relations',
      name: 'Sharanu',
      department: 'Private Dining, Chauffeur & City Tours',
      phone: '+91 80 4120 8805',
      email: 'sharanu@oxfordluxurystay.in',
      availability: '7:00 AM – 11:00 PM IST',
    },
    {
      role: 'Hospitality & Events Manager',
      name: 'Bindan',
      department: 'Executive Retreats, Salon Dining & Events',
      phone: '+91 80 4120 8812',
      email: 'bindan@oxfordluxurystay.in',
      availability: 'Mon – Sat · 9:30 AM – 6:30 PM IST',
    },
    {
      role: 'Facilities & Guest Services Head',
      name: 'Vinay',
      department: 'Suite Maintenance, Housekeeping & Billing',
      phone: '+91 80 4120 8815',
      email: 'vinay@oxfordluxurystay.in',
      availability: '8:00 AM – 8:00 PM IST',
    },
  ],
};
