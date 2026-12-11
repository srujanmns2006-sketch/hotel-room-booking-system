import { FormEvent, useState } from 'react';
import { ROOM_TYPE_IMAGES } from '../data/initialData';
import { AuthMode, CustomerAccount } from '../types/hotel';
import { ResilientImage } from './ResilientImage';

interface AuthViewProps {
  initialMode: AuthMode;
  customers: CustomerAccount[];
  onSignInSuccess: (account: CustomerAccount) => void;
  onRegisterSuccess: (account: Omit<CustomerAccount, 'id' | 'role'>) => CustomerAccount;
  onBackToRooms: () => void;
  onOpenOwnerPortal: () => void;
}

export function AuthView({
  initialMode,
  customers,
  onSignInSuccess,
  onRegisterSuccess,
  onBackToRooms,
  onOpenOwnerPortal,
}: AuthViewProps) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [signInEmail, setSignInEmail] = useState('elena.vance@domain.com');
  const [signInPassword, setSignInPassword] = useState('password123');
  const [showSignInPass, setShowSignInPass] = useState(false);

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPhone, setRegPhone] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [showRegPass, setShowRegPass] = useState(false);

  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'error';
    text: string;
  } | null>(null);

  const [forgotNotice, setForgotNotice] = useState(false);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setStatusMessage(null);
    setForgotNotice(false);
  };

  const handleSignInSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);
    setForgotNotice(false);

    const normalizedEmail = signInEmail.trim().toLowerCase();
    if (!normalizedEmail || !signInPassword) {
      setStatusMessage({
        type: 'error',
        text: 'Please enter both your email address and password.',
      });
      return;
    }

    const matched = customers.find(
      (c) => c.email.toLowerCase() === normalizedEmail && c.password === signInPassword
    );

    if (!matched) {
      setStatusMessage({
        type: 'error',
        text: 'No matching account found for those credentials. Try elena.vance@domain.com / password123 or register a new profile.',
      });
      return;
    }

    setStatusMessage({
      type: 'success',
      text: `Signed in as ${matched.name}. Returning to your reservations...`,
    });
    onSignInSuccess(matched);
  };

  const handleRegisterSubmit = (e: FormEvent) => {
    e.preventDefault();
    setStatusMessage(null);

    if (!regName.trim() || !regEmail.trim() || !regPhone.trim() || regPassword.length < 4) {
      setStatusMessage({
        type: 'error',
        text: 'Please complete all fields and choose a password of at least 4 characters.',
      });
      return;
    }

    const exists = customers.some(
      (c) => c.email.toLowerCase() === regEmail.trim().toLowerCase()
    );
    if (exists) {
      setStatusMessage({
        type: 'error',
        text: 'An account with this email already exists. Switch to Sign In to access it.',
      });
      return;
    }

    const created = onRegisterSuccess({
      name: regName.trim(),
      email: regEmail.trim(),
      phone: regPhone.trim(),
      password: regPassword,
    });

    setStatusMessage({
      type: 'success',
      text: `Guest account created for ${created.name}. You can now select and book a room.`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col justify-between p-gutter-lg md:p-gutter-xl bg-light-surface text-light-on-surface">
      {/* Minimal Auth Header */}
      <header className="max-w-[1040px] w-full mx-auto flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={onBackToRooms}
          className="flex items-center gap-gutter-sm text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded"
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
              Guest Portal
            </span>
          </div>
        </button>

        <button
          type="button"
          onClick={onBackToRooms}
          className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-4 py-2 text-label-lg text-light-primary hover:bg-light-surface-container-low transition-colors duration-state-change whitespace-nowrap shrink-0"
        >
          <span className="material-symbols-outlined text-title-md" aria-hidden="true">
            arrow_back
          </span>
          <span>Back to Rooms</span>
        </button>
      </header>

      {/* Centered Auth Card */}
      <main className="max-w-[1040px] w-full mx-auto my-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-sm">
          {/* Left Visual Panel */}
          <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-[560px]">
            <ResilientImage
              src={ROOM_TYPE_IMAGES['Deluxe Room']}
              alt="Sun-lit deluxe room at Oxford Luxury Stay"
              className="absolute inset-0 w-full h-full object-cover"
              fallbackTitle="Oxford Luxury Stay"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-light-primary/95 via-light-primary/65 to-light-primary/30 p-gutter-xl flex flex-col justify-end gap-gutter-md">
              <span className="inline-flex w-fit rounded-full bg-light-secondary-container text-light-on-secondary-container px-3 py-1 text-label-sm">
                Direct Guest Account
              </span>
              <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary text-balance">
                Manage your stays and receipts in one place.
              </h1>
              <p className="font-body text-body-md text-light-on-primary/90 text-pretty">
                Sign in to view upcoming reservations, download booking receipts, or register a new
                guest profile in seconds.
              </p>
            </div>
          </div>

          {/* Right Auth Form Panel */}
          <div className="lg:col-span-7 p-gutter-lg sm:p-gutter-xl md:p-section flex flex-col justify-center gap-gutter-lg">
            {/* Mode Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Account mode"
              className="inline-flex p-1 rounded-full bg-light-surface-container-low border border-light-outline-variant w-fit"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'signin'}
                onClick={() => switchMode('signin')}
                className={`rounded-full px-6 py-2 text-label-lg transition-colors duration-state-change ${
                  mode === 'signin'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                Sign In
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'register'}
                onClick={() => switchMode('register')}
                className={`rounded-full px-6 py-2 text-label-lg transition-colors duration-state-change ${
                  mode === 'register'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                Register
              </button>
            </div>

            {mode === 'signin' ? (
              <form onSubmit={handleSignInSubmit} className="flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    Welcome Back
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Enter your registered email and password to access your bookings.
                  </p>
                </div>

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
                      type="email"
                      placeholder="elena.vance@domain.com"
                      value={signInEmail}
                      onChange={(e) => setSignInEmail(e.target.value)}
                      inputMode="email"
                      className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-3.5 py-2.5 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </div>
                </label>

                <label className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="text-label-lg text-light-on-surface">Password</span>
                    <button
                      type="button"
                      onClick={() => setForgotNotice((prev) => !prev)}
                      className="text-label-sm text-light-secondary hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative flex items-center">
                    <span
                      className="material-symbols-outlined absolute left-3 text-light-on-surface-variant text-title-md pointer-events-none"
                      aria-hidden="true"
                    >
                      lock
                    </span>
                    <input
                      id="signin-password"
                      type={showSignInPass ? 'text' : 'password'}
                      value={signInPassword}
                      onChange={(e) => setSignInPassword(e.target.value)}
                      autoComplete="current-password"
                      className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-10 pr-10 py-2.5 text-body-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                    <button
                      type="button"
                      aria-label="Toggle password visibility"
                      onClick={() => setShowSignInPass((prev) => !prev)}
                      className="absolute right-3 text-light-on-surface-variant hover:text-light-on-surface"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        {showSignInPass ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </label>

                {forgotNotice && (
                  <p className="text-body-md text-on-warning-container bg-warning-container rounded px-3.5 py-2.5">
                    Demo guest access: <span className="font-mono">elena.vance@domain.com</span> /{' '}
                    <span className="font-mono">password123</span>. Or create a new guest profile
                    in the Register tab.
                  </p>
                )}

                <div className="pt-2 flex flex-col gap-gutter-md">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body transition-colors duration-state-change hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                  >
                    <span className="text-label-lg">Sign In to Account</span>
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleRegisterSubmit} className="flex flex-col gap-gutter-md">
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-headline-md text-light-on-surface">
                    Create Guest Account
                  </h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Register with your contact details to book rooms and track your stay history.
                  </p>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="text-label-lg text-light-on-surface">Customer Name</span>
                  <input
                    type="text"
                    placeholder="Julian Mercer"
                    value={regName}
                    onChange={(e) => setRegName(e.target.value)}
                    className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                  />
                </label>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-label-lg text-light-on-surface">Email Address</span>
                    <input
                      type="email"
                      placeholder="julian@domain.com"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      inputMode="email"
                      className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-label-lg text-light-on-surface">Phone Number</span>
                    <input
                      type="tel"
                      placeholder="+91 98450 12345"
                      value={regPhone}
                      onChange={(e) => setRegPhone(e.target.value)}
                      inputMode="tel"
                      className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="text-label-lg text-light-on-surface">Password</span>
                  <div className="relative flex items-center">
                    <input
                      id="register-password"
                      type={showRegPass ? 'text' : 'password'}
                      placeholder="Create a secure password"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      autoComplete="new-password"
                      className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-3.5 pr-10 py-2.5 text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                    />
                    <button
                      type="button"
                      aria-label="Toggle password visibility"
                      onClick={() => setShowRegPass((prev) => !prev)}
                      className="absolute right-3 text-light-on-surface-variant hover:text-light-on-surface"
                    >
                      <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                        {showRegPass ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </label>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-light-primary text-light-on-primary px-6 py-3 font-body transition-colors duration-state-change hover:bg-light-primary-container"
                  >
                    <span className="text-label-lg">Create Guest Account</span>
                  </button>
                </div>
              </form>
            )}

            {/* Feedback Message */}
            {statusMessage && (
              <div
                role="status"
                className={`rounded px-4 py-3 flex items-center gap-2 ${
                  statusMessage.type === 'success'
                    ? 'bg-success-container text-on-success-container'
                    : 'bg-light-error-container text-light-on-error-container'
                }`}
              >
                <span className="material-symbols-outlined text-title-md shrink-0" aria-hidden="true">
                  {statusMessage.type === 'success' ? 'check_circle' : 'error'}
                </span>
                <span className="text-body-md">{statusMessage.text}</span>
              </div>
            )}

            {/* Staff/Owner Entry */}
            <div className="pt-gutter-md border-t border-light-outline-variant flex items-center justify-between gap-gutter-md">
              <span className="text-body-md text-light-on-surface-variant">
                Hotel owner or front-desk staff?
              </span>
              <button
                type="button"
                onClick={onOpenOwnerPortal}
                className="inline-flex items-center gap-1 text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0"
              >
                <span>Open Owner Portal</span>
                <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
            </div>
          </div>
        </div>
      </main>

      {/* Minimal Auth Footer */}
      <footer className="max-w-[1040px] w-full mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-body-md text-light-on-surface-variant">
        <span>Oxford Luxury Stay · Secure Guest Access</span>
        <span className="font-mono text-mono-md">Guest Directory · Local Session</span>
      </footer>
    </div>
  );
}
