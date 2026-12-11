import { AppView, AuthMode, CustomerAccount } from '../types/hotel';

interface NavbarProps {
  currentView: AppView;
  currentUser: CustomerAccount | null;
  onNavigate: (view: AppView, authMode?: AuthMode) => void;
  onSignOut: () => void;
}

export function Navbar({ currentView, currentUser, onNavigate, onSignOut }: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 bg-light-surface border-b border-light-outline-variant">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-page-margin h-20 flex items-center justify-between gap-gutter-md md:gap-gutter-lg">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-gutter-sm text-left shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
        >
          <span className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-primary text-light-on-primary shrink-0">
            <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
              villa
            </span>
          </span>
          <div className="flex flex-col">
            <span className="font-headline text-title-lg text-light-on-surface leading-none whitespace-nowrap">
              Oxford Luxury Stay
            </span>
            <span className="font-body text-label-sm text-light-on-surface-variant whitespace-nowrap">
              Hotel Room Booking
            </span>
          </div>
        </button>

        <nav aria-label="Primary" className="hidden lg:flex items-center gap-gutter-lg">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className={`text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
              currentView === 'home'
                ? 'text-light-primary border-b-2 border-light-secondary pb-1'
                : 'text-light-on-surface-variant hover:text-light-primary pb-1 border-b-2 border-transparent'
            }`}
          >
            Rooms &amp; Booking
          </button>
          <button
            type="button"
            onClick={() => onNavigate('my-bookings')}
            className={`text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
              currentView === 'my-bookings'
                ? 'text-light-primary border-b-2 border-light-secondary pb-1'
                : 'text-light-on-surface-variant hover:text-light-primary pb-1 border-b-2 border-transparent'
            }`}
          >
            My Bookings
          </button>
          <button
            type="button"
            onClick={() => onNavigate('hotel-info')}
            className={`text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
              currentView === 'hotel-info'
                ? 'text-light-primary border-b-2 border-light-secondary pb-1'
                : 'text-light-on-surface-variant hover:text-light-primary pb-1 border-b-2 border-transparent'
            }`}
          >
            Hotel &amp; Owner
          </button>
          <button
            type="button"
            onClick={() => onNavigate('admin')}
            className={`text-label-lg whitespace-nowrap shrink-0 transition-colors duration-state-change ${
              currentView === 'admin'
                ? 'text-light-primary border-b-2 border-light-secondary pb-1'
                : 'text-light-on-surface-variant hover:text-light-primary pb-1 border-b-2 border-transparent'
            }`}
          >
            Admin Desk
          </button>
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          {currentUser ? (
            <>
              <div className="hidden sm:flex items-center gap-2 rounded-full bg-light-surface-container-low border border-light-outline-variant px-3.5 py-1.5">
                <span
                  className="material-symbols-outlined text-title-md text-light-primary"
                  aria-hidden="true"
                >
                  person
                </span>
                <span className="text-label-lg text-light-on-surface max-w-[140px] truncate">
                  {currentUser.name}
                </span>
              </div>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-4 sm:px-5 py-2.5 font-body transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
              >
                <span className="text-label-lg">Sign Out</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onNavigate('auth', 'signin')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest text-light-primary px-4 sm:px-5 py-2.5 font-body transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-low focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
              >
                <span className="text-label-lg">Sign In</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('auth', 'register')}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-4 sm:px-5 py-2.5 font-body transition-colors duration-state-change ease-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary whitespace-nowrap shrink-0"
              >
                <span className="text-label-lg">Register</span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Compact mobile/tablet navigation row */}
      <nav
        aria-label="Mobile Navigation"
        className="flex lg:hidden items-center justify-center gap-4 sm:gap-6 border-t border-light-outline-variant/60 px-4 py-2 bg-light-surface-container-low/60 overflow-x-auto"
      >
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className={`text-label-sm py-1 whitespace-nowrap shrink-0 ${
            currentView === 'home'
              ? 'text-light-primary border-b-2 border-light-secondary'
              : 'text-light-on-surface-variant'
          }`}
        >
          Rooms &amp; Booking
        </button>
        <button
          type="button"
          onClick={() => onNavigate('my-bookings')}
          className={`text-label-sm py-1 whitespace-nowrap shrink-0 ${
            currentView === 'my-bookings'
              ? 'text-light-primary border-b-2 border-light-secondary'
              : 'text-light-on-surface-variant'
          }`}
        >
          My Bookings
        </button>
        <button
          type="button"
          onClick={() => onNavigate('hotel-info')}
          className={`text-label-sm py-1 whitespace-nowrap shrink-0 ${
            currentView === 'hotel-info'
              ? 'text-light-primary border-b-2 border-light-secondary'
              : 'text-light-on-surface-variant'
          }`}
        >
          Hotel &amp; Owner
        </button>
        <button
          type="button"
          onClick={() => onNavigate('admin')}
          className={`text-label-sm py-1 whitespace-nowrap shrink-0 ${
            currentView === 'admin'
              ? 'text-light-primary border-b-2 border-light-secondary'
              : 'text-light-on-surface-variant'
          }`}
        >
          Admin Desk
        </button>
      </nav>
    </header>
  );
}
