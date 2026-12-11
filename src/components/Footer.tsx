import { AppView } from '../types/hotel';

interface FooterProps {
  onNavigate?: (view: AppView) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-low mt-auto">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-page-margin py-gutter-lg flex flex-col sm:flex-row items-center justify-between gap-gutter-md text-body-md text-light-on-surface-variant">
        <span>
          Oxford Luxury Stay · Bommanahalli, Beside Hongasandra Metro Station, Bengaluru · Front
          Desk 24/7
        </span>
        <div className="flex items-center gap-gutter-md">
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('hotel-info')}
              className="text-label-sm text-light-primary hover:underline whitespace-nowrap"
            >
              Owner &amp; Management Contacts
            </button>
          )}
          <span className="font-mono text-mono-md whitespace-nowrap">INR (₹) Direct Booking</span>
        </div>
      </div>
    </footer>
  );
}
