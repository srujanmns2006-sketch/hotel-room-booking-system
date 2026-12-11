import { useState } from 'react';
import {
  HOTEL_EXTERIOR_IMAGE,
  HOTEL_OWNER_IMAGE,
  HOTEL_PROFILE,
} from '../data/initialData';
import { ResilientImage } from './ResilientImage';

interface HotelDetailsViewProps {
  onBookRoom: () => void;
}

export function HotelDetailsView({ onBookRoom }: HotelDetailsViewProps) {
  const [copiedAddress, setCopiedAddress] = useState(false);

  const fullAddress = `${HOTEL_PROFILE.addressLine1}, ${HOTEL_PROFILE.addressLine2}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(fullAddress);
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2500);
    } catch {
      setCopiedAddress(true);
      setTimeout(() => setCopiedAddress(false), 2500);
    }
  };

  return (
    <main className="flex-1 max-w-[1200px] w-full mx-auto px-4 sm:px-page-margin py-gutter-xl flex flex-col gap-section">
      {/* Page Title & Action */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
        <div className="flex flex-col gap-1">
          <span className="text-label-sm text-light-secondary">
            {HOTEL_PROFILE.tagline} · Est. {HOTEL_PROFILE.established}
          </span>
          <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface">
            About Oxford Luxury Stay
          </h1>
          <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
            Meet our proprietor, inspect our courtyard property in Bengaluru, and reach our
            hospitality management team directly.
          </p>
        </div>

        <button
          type="button"
          onClick={onBookRoom}
          className="inline-flex w-fit items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body transition-colors duration-state-change hover:bg-light-primary-container shrink-0"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            calendar_month
          </span>
          <span className="text-label-lg">Reserve a Room</span>
        </button>
      </section>

      {/* Hotel Image & Property Highlights */}
      <section aria-label="Hotel property showcase" className="flex flex-col gap-gutter-lg">
        <div className="rounded-md overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest shadow-sm">
          <div className="relative">
            <ResilientImage
              src={HOTEL_EXTERIOR_IMAGE}
              alt="Exterior courtyard facade of Oxford Luxury Stay in Bengaluru"
              className="w-full h-[320px] sm:h-[420px] object-cover"
              fallbackTitle="Oxford Luxury Stay Exterior"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-light-primary/90 via-light-primary/45 to-transparent p-gutter-lg sm:p-gutter-xl flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md">
              <div className="flex flex-col gap-1">
                <span className="text-label-sm text-light-secondary-container">
                  Heritage Courtyard Property
                </span>
                <h2 className="font-headline text-headline-md md:text-headline-lg text-light-on-primary">
                  Oxford Luxury Stay · Bommanahalli
                </h2>
              </div>
              <span className="font-mono text-mono-md text-light-on-primary/90 tabular-nums">
                {HOTEL_PROFILE.coordinates}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-light-outline-variant bg-light-surface-container-low">
            <div className="px-gutter-lg py-gutter-md flex items-center gap-gutter-md">
              <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                schedule
              </span>
              <div>
                <p className="text-label-sm text-light-on-surface-variant">Check-in / Check-out</p>
                <p className="text-body-md font-medium text-light-on-surface tabular-nums">
                  {HOTEL_PROFILE.checkInTime} / {HOTEL_PROFILE.checkOutTime}
                </p>
              </div>
            </div>
            <div className="px-gutter-lg py-gutter-md flex items-center gap-gutter-md">
              <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                call
              </span>
              <div>
                <p className="text-label-sm text-light-on-surface-variant">24/7 Front Desk</p>
                <a
                  href={`tel:${HOTEL_PROFILE.frontDeskPhone.replace(/\s+/g, '')}`}
                  className="font-mono text-mono-md text-light-primary hover:underline tabular-nums"
                >
                  {HOTEL_PROFILE.frontDeskPhone}
                </a>
              </div>
            </div>
            <div className="px-gutter-lg py-gutter-md flex items-center gap-gutter-md">
              <span className="material-symbols-outlined text-title-lg text-light-primary" aria-hidden="true">
                mail
              </span>
              <div>
                <p className="text-label-sm text-light-on-surface-variant">Reservations Desk</p>
                <a
                  href={`mailto:${HOTEL_PROFILE.reservationsEmail}`}
                  className="text-body-md font-medium text-light-primary hover:underline"
                >
                  {HOTEL_PROFILE.reservationsEmail}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Owner Details Section */}
      <section aria-label="Owner details" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Proprietor &amp; Ownership
          </h2>
          <p className="text-body-md text-light-on-surface-variant">
            Leadership and personal stewardship behind Oxford Luxury Stay.
          </p>
        </div>

        <article className="grid grid-cols-1 lg:grid-cols-12 rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-sm items-stretch">
          <div className="lg:col-span-5 bg-light-surface-container-low flex items-center justify-center">
            <ResilientImage
              src={HOTEL_OWNER_IMAGE}
              alt={`${HOTEL_PROFILE.owner.name}, ${HOTEL_PROFILE.owner.title}`}
              className="w-full h-full max-h-[420px] object-contain"
              fallbackTitle={HOTEL_PROFILE.owner.name}
            />
          </div>

          <div className="lg:col-span-7 p-gutter-lg sm:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <div className="flex flex-wrap items-center gap-2 text-label-sm text-light-secondary">
                <span>{HOTEL_PROFILE.owner.title}</span>
                <span aria-hidden="true">·</span>
                <span>{HOTEL_PROFILE.owner.experience}</span>
              </div>
              <h3 className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface">
                {HOTEL_PROFILE.owner.name}
              </h3>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                {HOTEL_PROFILE.owner.bio}
              </p>
            </div>

            <div className="pt-gutter-md border-t border-light-outline-variant grid grid-cols-1 sm:grid-cols-3 gap-gutter-md">
              <div>
                <p className="text-label-sm text-light-on-surface-variant">Founders&apos; Office Email</p>
                <a
                  href={`mailto:${HOTEL_PROFILE.owner.email}`}
                  className="text-body-md font-medium text-light-primary hover:underline break-all"
                >
                  {HOTEL_PROFILE.owner.email}
                </a>
              </div>
              <div>
                <p className="text-label-sm text-light-on-surface-variant">Direct Executive Line</p>
                <a
                  href={`tel:${HOTEL_PROFILE.owner.phone.replace(/\s+/g, '')}`}
                  className="font-mono text-mono-md text-light-primary hover:underline tabular-nums"
                >
                  {HOTEL_PROFILE.owner.phone}
                </a>
              </div>
              <div>
                <p className="text-label-sm text-light-on-surface-variant">Consultation Hours</p>
                <p className="text-body-md text-light-on-surface">
                  {HOTEL_PROFILE.owner.officeHours}
                </p>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* Hotel Location & Connectivity */}
      <section aria-label="Hotel location" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Location &amp; Transit Access
          </h2>
          <p className="text-body-md text-light-on-surface-variant">
            Conveniently located in Bommanahalli, right beside Hongasandra Metro Station in South
            Bengaluru.
          </p>
        </div>

        <div className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg sm:p-gutter-xl shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl">
          <div className="lg:col-span-5 flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-sm">
              <span className="text-label-sm text-light-secondary">Property Address</span>
              <h3 className="font-headline text-title-lg text-light-on-surface">
                {HOTEL_PROFILE.name}
              </h3>
              <address className="not-italic text-body-lg text-light-on-surface-variant leading-relaxed">
                {HOTEL_PROFILE.addressLine1}
                <br />
                {HOTEL_PROFILE.addressLine2}
              </address>
              <p className="font-mono text-mono-md text-light-on-surface-variant pt-1">
                GPS: {HOTEL_PROFILE.coordinates}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                onClick={handleCopyAddress}
                className="inline-flex items-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-low px-5 py-2.5 text-label-lg text-light-primary hover:bg-light-surface-container transition-colors duration-state-change"
              >
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  {copiedAddress ? 'check' : 'content_copy'}
                </span>
                <span>{copiedAddress ? 'Address Copied' : 'Copy Street Address'}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            {HOTEL_PROFILE.landmarks.map((item) => (
              <div
                key={item.label}
                className="rounded bg-light-surface-container-low border border-light-outline-variant p-gutter-md flex flex-col justify-between gap-1"
              >
                <span className="text-label-lg text-light-on-surface">{item.label}</span>
                <span className="font-mono text-mono-md text-light-secondary tabular-nums">
                  {item.distance}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Hotel Management Contacts */}
      <section aria-label="Hotel management contacts" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-1">
          <h2 className="font-headline text-headline-md text-light-on-surface">
            Hotel Management Contacts
          </h2>
          <p className="text-body-md text-light-on-surface-variant">
            Direct lines and emails for reservations, guest relations, and executive leadership.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          {HOTEL_PROFILE.managementContacts.map((contact) => (
            <article
              key={contact.email}
              className="rounded-md bg-light-surface-container-lowest border border-light-outline-variant p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
            >
              <div className="flex items-start justify-between gap-gutter-md border-b border-light-outline-variant pb-gutter-md">
                <div className="flex flex-col gap-1">
                  <span className="text-label-sm text-light-secondary">{contact.role}</span>
                  <h3 className="font-headline text-title-lg text-light-on-surface">
                    {contact.name}
                  </h3>
                  <p className="text-body-md text-light-on-surface-variant">{contact.department}</p>
                </div>
                <span className="text-label-sm text-light-on-surface-variant text-right shrink-0">
                  {contact.availability}
                </span>
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm text-body-md">
                <a
                  href={`tel:${contact.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-2 font-mono text-mono-md text-light-primary hover:underline tabular-nums"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    call
                  </span>
                  <span>{contact.phone}</span>
                </a>
                <a
                  href={`mailto:${contact.email}`}
                  className="inline-flex items-center gap-2 text-body-md font-medium text-light-primary hover:underline"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    mail
                  </span>
                  <span>{contact.email}</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
