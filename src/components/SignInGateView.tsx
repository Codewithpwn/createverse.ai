import { FormEvent, useState } from 'react';
import { OWNER_EMAIL, UserSession } from '../types/studio';

interface SignInGateViewProps {
  onSignIn: (session: UserSession) => void;
  onBackToStudio?: () => void;
  initialEmail?: string;
}

export function SignInGateView({
  onSignIn,
  onBackToStudio,
  initialEmail = OWNER_EMAIL,
}: SignInGateViewProps) {
  const [email, setEmail] = useState(initialEmail);
  const [password, setPassword] = useState('••••••••••••');
  const [showPassword, setShowPassword] = useState(false);
  const [resetNotice, setResetNotice] = useState<string | null>(null);
  const [showGooglePicker, setShowGooglePicker] = useState(false);

  const normalizedEmail = email.trim().toLowerCase();
  const isOwnerEmail = normalizedEmail === OWNER_EMAIL;

  function buildSession(targetEmail: string): UserSession {
    const clean = targetEmail.trim().toLowerCase();
    const owner = clean === OWNER_EMAIL;
    if (owner) {
      return {
        email: OWNER_EMAIL,
        name: 'Pawan Bhokare',
        initials: 'OW',
        isOwner: true,
        planName: 'Owner Free',
        creditsRemaining: 'Unlimited',
      };
    }
    const localPart = clean.split('@')[0] || 'creator';
    const initials = localPart.slice(0, 2).toUpperCase();
    return {
      email: clean || 'creator@studio.in',
      name: localPart,
      initials,
      isOwner: false,
      planName: 'Basic',
      creditsRemaining: 300,
    };
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!email.trim()) return;
    onSignIn(buildSession(email));
  }

  return (
    <main className="min-h-screen flex items-center justify-center p-gutter-lg bg-light-surface dark:bg-dark-surface">
      <section
        aria-labelledby="auth-heading"
        className="w-full max-w-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-xl flex flex-col gap-gutter-lg"
      >
        <header className="flex flex-col items-center text-center gap-gutter-sm">
          <div className="w-12 h-12 rounded-md bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center">
            <span className="material-symbols-outlined text-[26px]" aria-hidden="true">
              auto_awesome_motion
            </span>
          </div>
          <h1
            id="auth-heading"
            className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface"
          >
            Sign in to CreateVerse AI
          </h1>
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant text-pretty">
            Everyone signs in with their own credentials. Lifetime free access is restricted strictly
            to the verified owner account.
          </p>
        </header>

        <div className="flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={() => setShowGooglePicker((prev) => !prev)}
            className="w-full py-2.5 px-gutter-md rounded bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-label text-label-lg hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest transition-colors duration-state-change cursor-pointer flex items-center justify-center gap-gutter-sm"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              account_circle
            </span>
            <span>Continue with Google</span>
          </button>

          {showGooglePicker && (
            <div className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-sm flex flex-col gap-gutter-xs">
              <p className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant px-gutter-xs">
                Select Google account
              </p>
              <button
                type="button"
                onClick={() => onSignIn(buildSession(OWNER_EMAIL))}
                className="w-full text-left px-gutter-sm py-2 rounded hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high flex items-center justify-between gap-gutter-sm cursor-pointer"
              >
                <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface truncate">
                  {OWNER_EMAIL}
                </span>
                <span className="font-mono text-mono-sm text-success shrink-0">OWNER</span>
              </button>
              <button
                type="button"
                onClick={() => onSignIn(buildSession('aarav.creator@gmail.com'))}
                className="w-full text-left px-gutter-sm py-2 rounded hover:bg-light-surface-container-high dark:hover:bg-dark-surface-container-high flex items-center justify-between gap-gutter-sm cursor-pointer"
              >
                <span className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface truncate">
                  aarav.creator@gmail.com
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant dark:text-dark-on-surface-variant shrink-0">
                  STANDARD
                </span>
              </button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-gutter-sm">
          <div className="flex-1 h-px bg-light-outline-variant dark:bg-dark-outline-variant" />
          <span className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            OR EMAIL LOGIN
          </span>
          <div className="flex-1 h-px bg-light-outline-variant dark:bg-dark-outline-variant" />
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs">
            <label
              htmlFor="email-input"
              className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
            >
              Email address
            </label>
            <input
              id="email-input"
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setResetNotice(null);
              }}
              required
              className="w-full rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md px-gutter-sm py-2.5 focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
            />
          </div>

          <div className="flex flex-col gap-gutter-xs">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password-input"
                className="font-label text-label-md text-light-on-surface dark:text-dark-on-surface"
              >
                Password
              </label>
              <button
                type="button"
                onClick={() =>
                  setResetNotice(
                    `Password reset instructions prepared for ${email.trim() || 'your email'}.`,
                  )
                }
                className="font-label text-label-sm text-light-primary dark:text-dark-primary hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>
            <div className="relative">
              <input
                id="password-input"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface font-body text-body-md px-gutter-sm py-2.5 pr-10 focus:border-light-primary dark:focus:border-dark-primary focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Reveal password'}
                className="absolute right-2.5 top-2.5 text-light-on-surface-variant dark:text-dark-on-surface-variant cursor-pointer"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </div>

          {resetNotice && (
            <p className="font-body text-body-sm text-light-secondary dark:text-dark-secondary">
              {resetNotice}
            </p>
          )}

          <div
            className={`rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border p-gutter-sm flex items-start gap-gutter-sm ${
              isOwnerEmail
                ? 'border-light-primary dark:border-dark-primary'
                : 'border-light-outline-variant dark:border-dark-outline-variant'
            }`}
          >
            <span
              className={`material-symbols-outlined text-[18px] mt-0.5 ${
                isOwnerEmail ? 'text-success' : 'text-warning'
              }`}
              aria-hidden="true"
            >
              {isOwnerEmail ? 'verified_user' : 'payments'}
            </span>
            <p className="font-body text-body-sm text-light-on-surface dark:text-dark-on-surface">
              {isOwnerEmail
                ? 'Verified Owner Email: Lifetime Free Access (₹0 · All Studio Features Unlocked).'
                : 'Standard User Account: Paid Razorpay plan required (Basic ₹199 / Advance ₹399 / Pro ₹499).'}
            </p>
          </div>

          <button
            type="submit"
            className="w-full py-2.5 px-gutter-md rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change cursor-pointer"
          >
            Sign In to Studio
          </button>

          {onBackToStudio && (
            <button
              type="button"
              onClick={onBackToStudio}
              className="w-full py-2 px-gutter-md rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-label text-label-md hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest transition-colors duration-state-change cursor-pointer"
            >
              Return to Studio
            </button>
          )}
        </form>

        <footer className="text-center">
          <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Standard accounts require Basic (₹199), Advance (₹399), or Pro (₹499) via Razorpay.
          </p>
        </footer>
      </section>
    </main>
  );
}
