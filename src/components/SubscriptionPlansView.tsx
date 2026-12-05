import { useState } from 'react';
import { PLAN_TIERS } from '../data/studioData';
import { OWNER_EMAIL, PlanTier, UserSession } from '../types/studio';

interface SubscriptionPlansViewProps {
  session: UserSession;
  onSelectPlan: (tier: PlanTier) => void;
}

export function SubscriptionPlansView({ session, onSelectPlan }: SubscriptionPlansViewProps) {
  const [selectedTier, setSelectedTier] = useState<PlanTier | null>(null);
  const [checkoutDone, setCheckoutDone] = useState<string | null>(null);

  function handleConfirmPlan() {
    if (!selectedTier) return;
    onSelectPlan(selectedTier);
    setCheckoutDone(
      session.isOwner
        ? `${selectedTier.name} tier previewed — Owner lifetime ₹0 bypass remains active.`
        : `${selectedTier.name} plan activated (${selectedTier.credits.toLocaleString()} monthly credits).`,
    );
    setSelectedTier(null);
  }

  return (
    <main className="p-gutter-md lg:p-gutter-lg max-w-[1360px] w-full mx-auto flex flex-col gap-gutter-xl pb-gutter-xl">
      {/* Owner Free Access Banner */}
      <section
        aria-labelledby="owner-banner-title"
        className="rounded-lg bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-primary dark:border-dark-primary p-gutter-lg flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md"
      >
        <div className="flex items-start gap-gutter-md">
          <div className="w-12 h-12 rounded-md bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[24px]" aria-hidden="true">
              {session.isOwner ? 'verified_user' : 'payments'}
            </span>
          </div>
          <div className="flex flex-col gap-gutter-xs">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <h2
                id="owner-banner-title"
                className="font-title text-title-lg text-light-on-surface dark:text-dark-on-surface"
              >
                {session.isOwner
                  ? 'Owner Account Active — All Features Free'
                  : `Active Plan: ${session.planName}`}
              </h2>
              <span
                role="status"
                className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-success text-on-success font-label text-label-sm tabular-nums"
              >
                {session.isOwner ? '₹0 / Unlimited' : `${session.creditsRemaining} cr remaining`}
              </span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant max-w-prose text-pretty">
              {session.isOwner ? (
                <>
                  Verified lifetime free access is locked exclusively to{' '}
                  <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface">
                    {OWNER_EMAIL}
                  </span>
                  . All other users must subscribe via Razorpay in INR.
                </>
              ) : (
                <>
                  Signed in as{' '}
                  <span className="font-mono text-mono-md text-light-on-surface dark:text-dark-on-surface">
                    {session.email}
                  </span>
                  . Select a monthly Razorpay INR plan below to unlock higher render quotas and
                  Kling motion.
                </>
              )}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-gutter-sm shrink-0">
          <span className="font-mono text-mono-md px-gutter-md py-2 rounded bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface tabular-nums">
            {session.isOwner
              ? 'Provider Spend: ₹0.00 billed'
              : `Current Tier: ${session.planName}`}
          </span>
        </div>
      </section>

      {checkoutDone && (
        <div
          role="status"
          className="rounded-md bg-light-surface-container dark:bg-dark-surface-container border border-success p-gutter-md flex items-center justify-between gap-gutter-md"
        >
          <div className="flex items-center gap-gutter-sm">
            <span className="material-symbols-outlined text-[20px] text-success" aria-hidden="true">
              check_circle
            </span>
            <p className="font-body text-body-md text-light-on-surface dark:text-dark-on-surface">
              {checkoutDone}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCheckoutDone(null)}
            className="font-label text-label-sm text-light-on-surface-variant dark:text-dark-on-surface-variant hover:underline cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Customer Pricing Plans (INR / Razorpay) */}
      <section aria-labelledby="plans-heading" className="flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-gutter-xs">
          <h2
            id="plans-heading"
            className="font-headline text-headline-lg text-light-on-surface dark:text-dark-on-surface"
          >
            Customer Subscription Plans
          </h2>
          <p className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
            Configured monthly INR tiers with sustainable credit allocations and Razorpay webhook
            billing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {PLAN_TIERS.map((tier) => {
            const cardBorder =
              tier.accent === 'primary'
                ? 'border-light-primary dark:border-dark-primary'
                : tier.accent === 'secondary'
                  ? 'border-light-secondary dark:border-dark-secondary'
                  : 'border-light-outline-variant dark:border-dark-outline-variant';

            const badgeStyle =
              tier.accent === 'primary'
                ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container'
                : tier.accent === 'secondary'
                  ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container'
                  : 'bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface-variant dark:text-dark-on-surface-variant';

            const btnStyle =
              tier.accent === 'primary'
                ? 'bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container hover:opacity-90'
                : tier.accent === 'secondary'
                  ? 'bg-light-secondary-container dark:bg-dark-secondary-container text-light-on-secondary-container dark:text-dark-on-secondary-container hover:opacity-90'
                  : 'bg-light-surface-container-high dark:bg-dark-surface-container-high border border-light-outline-variant dark:border-dark-outline-variant text-light-on-surface dark:text-dark-on-surface hover:bg-light-surface-container-highest dark:hover:bg-dark-surface-container-highest';

            return (
              <article
                key={tier.id}
                className={`h-full rounded-lg bg-light-surface-container dark:bg-dark-surface-container border p-gutter-lg flex flex-col justify-between gap-gutter-lg ${cardBorder}`}
              >
                <div className="flex flex-col gap-gutter-md">
                  <header className="flex items-start justify-between gap-gutter-sm">
                    <div>
                      <h3 className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface">
                        {tier.name}
                      </h3>
                      <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant">
                        {tier.audience}
                      </p>
                    </div>
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-mono text-mono-sm whitespace-nowrap ${badgeStyle}`}
                    >
                      {tier.badge}
                    </span>
                  </header>

                  <div className="flex items-baseline gap-gutter-xs">
                    <span className="font-display text-display-lg text-light-on-surface dark:text-dark-on-surface tabular-nums">
                      ₹{tier.priceInr}
                    </span>
                    <span className="font-body text-body-md text-light-on-surface-variant dark:text-dark-on-surface-variant">
                      / month
                    </span>
                  </div>

                  <ul className="flex flex-col gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant dark:border-dark-outline-variant">
                    {tier.features.map((feat) => (
                      <li
                        key={feat}
                        className="flex items-center gap-gutter-sm font-body text-body-md text-light-on-surface dark:text-dark-on-surface"
                      >
                        <span
                          className="material-symbols-outlined text-[18px] text-success shrink-0"
                          aria-hidden="true"
                        >
                          check_circle
                        </span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <footer>
                  <button
                    type="button"
                    onClick={() => setSelectedTier(tier)}
                    className={`w-full py-2.5 px-gutter-md rounded font-label text-label-lg transition-all duration-state-change cursor-pointer ${btnStyle}`}
                  >
                    Configure {tier.name} Plan
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </section>

      {/* Plan Configuration Modal */}
      {selectedTier && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="plan-modal-title"
          className="fixed inset-0 z-40 bg-black/60 flex items-center justify-center p-gutter-md"
        >
          <div className="w-full max-w-md rounded-lg bg-light-surface-container dark:bg-dark-surface-container border border-light-outline-variant dark:border-dark-outline-variant p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h3
                id="plan-modal-title"
                className="font-headline text-headline-md text-light-on-surface dark:text-dark-on-surface"
              >
                Razorpay INR Configuration
              </h3>
              <button
                type="button"
                onClick={() => setSelectedTier(null)}
                aria-label="Close modal"
                className="w-8 h-8 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="rounded bg-light-surface-container-low dark:bg-dark-surface-container-low border border-light-outline-variant dark:border-dark-outline-variant p-gutter-md flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-title text-title-md text-light-on-surface dark:text-dark-on-surface">
                  {selectedTier.name} Monthly Tier
                </span>
                <span className="font-mono text-mono-md text-light-primary dark:text-dark-primary tabular-nums">
                  ₹{selectedTier.priceInr}/mo
                </span>
              </div>
              <p className="font-body text-body-sm text-light-on-surface-variant dark:text-dark-on-surface-variant tabular-nums">
                {selectedTier.credits.toLocaleString()} credits · Webhook:
                subscription.authenticated
              </p>
              {session.isOwner && (
                <p className="font-body text-body-sm text-success pt-1">
                  Owner Gate detected ({session.email}): ₹0 billed on your account.
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() => setSelectedTier(null)}
                className="px-gutter-md py-2 rounded bg-light-surface-container-high dark:bg-dark-surface-container-high text-light-on-surface dark:text-dark-on-surface font-label text-label-md cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmPlan}
                className="px-gutter-md py-2 rounded bg-light-primary-container dark:bg-dark-primary-container text-light-on-primary-container dark:text-dark-on-primary-container font-label text-label-md cursor-pointer"
              >
                {session.isOwner ? 'Save Tier Config' : `Activate ₹${selectedTier.priceInr}/mo`}
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
